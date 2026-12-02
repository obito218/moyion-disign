'use strict';

const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const Database = require('better-sqlite3');

const EVENT = Object.freeze({
  MEMBER_NEW: 'member_new',
  MEMBER_REJOIN: 'member_rejoin',
  DM_SENT: 'dm_sent',
  DM_FAILED: 'dm_failed',
  DM_SKIPPED: 'dm_skipped',
  PUBLIC_FALLBACK: 'public_fallback',
  CLICK_BOOK: 'click_book',
  CLICK_DISCOVER: 'click_discover',
  CLICK_COMMUNITY: 'click_community',
  CLICK_OFFERS: 'click_offers',
  CLICK_SHOW_WELCOME: 'click_show_welcome',
  BOOKING_CONFIRMED: 'booking_confirmed',
});

// Un même membre qui clique plusieurs fois de suite sur le même bouton ne compte qu'une fois.
const CLICK_DEDUP_MS = 10_000;

const MIGRATIONS = [
  `
  CREATE TABLE meta (key TEXT PRIMARY KEY, value TEXT NOT NULL);
  CREATE TABLE settings (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL,
    updated_at INTEGER NOT NULL,
    updated_by TEXT
  );
  CREATE TABLE members (
    member_hash TEXT PRIMARY KEY,
    first_joined_at INTEGER NOT NULL,
    last_joined_at INTEGER NOT NULL,
    join_count INTEGER NOT NULL DEFAULT 1,
    dm_status TEXT NOT NULL DEFAULT 'pending',
    dm_at INTEGER
  );
  CREATE TABLE events (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    type TEXT NOT NULL,
    source TEXT NOT NULL DEFAULT 'dm',
    member_hash TEXT,
    detail TEXT,
    created_at INTEGER NOT NULL
  );
  CREATE INDEX idx_events_type_time ON events(type, created_at);
  CREATE INDEX idx_events_member ON events(member_hash, type);
  `,
];

function openDatabase(filePath, { secret, now = () => Date.now() } = {}) {
  if (filePath !== ':memory:') fs.mkdirSync(path.dirname(filePath), { recursive: true });
  const db = new Database(filePath);
  db.pragma('journal_mode = WAL');
  db.pragma('foreign_keys = ON');
  db.pragma('busy_timeout = 5000');

  const version = db.pragma('user_version', { simple: true });
  for (let v = version; v < MIGRATIONS.length; v += 1) {
    db.transaction(() => {
      db.exec(MIGRATIONS[v]);
      db.pragma(`user_version = ${v + 1}`);
    })();
  }

  const q = {
    metaGet: db.prepare('SELECT value FROM meta WHERE key = ?'),
    metaSet: db.prepare('INSERT INTO meta (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value'),
    settingsAll: db.prepare('SELECT key, value FROM settings'),
    settingsSet: db.prepare(`INSERT INTO settings (key, value, updated_at, updated_by) VALUES (?, ?, ?, ?)
      ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at, updated_by = excluded.updated_by`),
    settingsDelete: db.prepare('DELETE FROM settings WHERE key = ?'),
    memberGet: db.prepare('SELECT * FROM members WHERE member_hash = ?'),
    memberInsert: db.prepare('INSERT INTO members (member_hash, first_joined_at, last_joined_at) VALUES (?, ?, ?)'),
    memberRejoin: db.prepare('UPDATE members SET last_joined_at = ?, join_count = join_count + 1 WHERE member_hash = ?'),
    memberDm: db.prepare('UPDATE members SET dm_status = ?, dm_at = ? WHERE member_hash = ?'),
    eventInsert: db.prepare('INSERT INTO events (type, source, member_hash, detail, created_at) VALUES (?, ?, ?, ?, ?)'),
    lastEvent: db.prepare('SELECT created_at FROM events WHERE type = ? AND member_hash = ? ORDER BY id DESC LIMIT 1'),
    countByType: db.prepare(`SELECT type, COUNT(*) AS n FROM events WHERE created_at >= ? AND source != 'test' GROUP BY type`),
    uniqueByType: db.prepare(`SELECT COUNT(DISTINCT member_hash) AS n FROM events WHERE type = ? AND created_at >= ? AND source != 'test' AND member_hash IS NOT NULL`),
    bookingsByCoach: db.prepare(`SELECT detail AS coach, COUNT(*) AS n FROM events WHERE type = ? AND created_at >= ? GROUP BY detail`),
    clicksBySource: db.prepare(`SELECT source, COUNT(*) AS n FROM events WHERE type = ? AND created_at >= ? AND source != 'test' GROUP BY source`),
    testCount: db.prepare(`SELECT COUNT(*) AS n FROM events WHERE source = 'test' AND created_at >= ?`),
    lastBooking: db.prepare('SELECT id FROM events WHERE type = ? AND detail = ? ORDER BY id DESC LIMIT 1'),
    deleteEvent: db.prepare('DELETE FROM events WHERE id = ?'),
  };

  // Les identifiants Discord des membres sont pseudonymisés (HMAC) avant d'être enregistrés.
  let hashSecret = secret;
  if (!hashSecret) {
    hashSecret = q.metaGet.get('hash_secret')?.value;
    if (!hashSecret) {
      hashSecret = crypto.randomBytes(32).toString('hex');
      q.metaSet.run('hash_secret', hashSecret);
    }
  }
  const hashMember = (userId) => crypto.createHmac('sha256', hashSecret).update(String(userId)).digest('hex').slice(0, 32);

  const settings = {
    all() {
      const out = {};
      for (const row of q.settingsAll.all()) out[row.key] = JSON.parse(row.value);
      return out;
    },
    set(key, value, updatedBy = null) {
      q.settingsSet.run(key, JSON.stringify(value), now(), updatedBy);
    },
    delete(key) {
      q.settingsDelete.run(key);
    },
  };

  const members = {
    /** Enregistre une arrivée. Renvoie { isNew, alreadyWelcomed }. */
    recordJoin: db.transaction((memberHash) => {
      const t = now();
      const existing = q.memberGet.get(memberHash);
      if (!existing) {
        q.memberInsert.run(memberHash, t, t);
        return { isNew: true, alreadyWelcomed: false };
      }
      q.memberRejoin.run(t, memberHash);
      return { isNew: false, alreadyWelcomed: existing.dm_status === 'sent' };
    }),
    setDmStatus(memberHash, status) {
      q.memberDm.run(status, now(), memberHash);
    },
    get(memberHash) {
      return q.memberGet.get(memberHash) ?? null;
    },
  };

  const events = {
    record(type, { source = 'dm', memberHash = null, detail = null } = {}) {
      q.eventInsert.run(type, source, memberHash, detail, now());
    },
    /** Enregistre un clic sauf si le même membre a cliqué sur le même bouton il y a moins de 10 s. */
    recordClick(type, { source = 'dm', memberHash, detail = null }) {
      const last = q.lastEvent.get(type, memberHash);
      if (last && now() - last.created_at < CLICK_DEDUP_MS) return false;
      q.eventInsert.run(type, source, memberHash, detail, now());
      return true;
    },
    removeLastBooking(coachKey) {
      const row = q.lastBooking.get(EVENT.BOOKING_CONFIRMED, coachKey);
      if (!row) return false;
      q.deleteEvent.run(row.id);
      return true;
    },
  };

  const stats = {
    get({ since = 0 } = {}) {
      const counts = Object.fromEntries(Object.values(EVENT).map((t) => [t, 0]));
      for (const row of q.countByType.all(since)) counts[row.type] = row.n;
      const bookingsByCoach = {};
      for (const row of q.bookingsByCoach.all(EVENT.BOOKING_CONFIRMED, since)) bookingsByCoach[row.coach] = row.n;
      const bookClicksBySource = {};
      for (const row of q.clicksBySource.all(EVENT.CLICK_BOOK, since)) bookClicksBySource[row.source] = row.n;
      return {
        counts,
        uniqueBookClickers: q.uniqueByType.get(EVENT.CLICK_BOOK, since).n,
        bookingsByCoach,
        bookClicksBySource,
        testEvents: q.testCount.get(since).n,
      };
    },
  };

  const meta = {
    get: (key) => q.metaGet.get(key)?.value ?? null,
    set: (key, value) => q.metaSet.run(key, String(value)),
    /** Renvoie l'index suivant d'un compteur circulaire (rotation des rendez-vous). */
    nextRotation: db.transaction((size) => {
      const current = Number(q.metaGet.get('rotation_index')?.value ?? -1);
      const next = (current + 1) % size;
      q.metaSet.run('rotation_index', String(next));
      return next;
    }),
  };

  return {
    raw: db,
    hashMember,
    settings,
    members,
    events,
    stats,
    meta,
    close: () => db.close(),
  };
}

module.exports = { openDatabase, EVENT, CLICK_DEDUP_MS };
