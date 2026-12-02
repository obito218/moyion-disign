'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { openDatabase, EVENT } = require('../src/database');

test('arrivées : nouveau membre puis retour', () => {
  const db = openDatabase(':memory:', { secret: 's' });
  const h = db.hashMember('700000000000000001');
  assert.deepEqual(db.members.recordJoin(h), { isNew: true, alreadyWelcomed: false });
  db.members.setDmStatus(h, 'sent');
  assert.deepEqual(db.members.recordJoin(h), { isNew: false, alreadyWelcomed: true });
  assert.equal(db.members.get(h).join_count, 2);
});

test("l'identifiant Discord n'est jamais stocké en clair", () => {
  const db = openDatabase(':memory:', { secret: 's' });
  const id = '700000000000000001';
  const h = db.hashMember(id);
  db.members.recordJoin(h);
  db.events.record(EVENT.DM_SENT, { memberHash: h });
  const dump = JSON.stringify([db.raw.prepare('SELECT * FROM members').all(), db.raw.prepare('SELECT * FROM events').all()]);
  assert.ok(!dump.includes(id));
  assert.equal(h.length, 32);
});

test('un double clic rapproché ne compte qu’une fois', () => {
  let t = 1_000_000;
  const db = openDatabase(':memory:', { secret: 's', now: () => t });
  const h = db.hashMember('1');
  assert.equal(db.events.recordClick(EVENT.CLICK_BOOK, { memberHash: h }), true);
  t += 3_000;
  assert.equal(db.events.recordClick(EVENT.CLICK_BOOK, { memberHash: h }), false);
  t += 11_000;
  assert.equal(db.events.recordClick(EVENT.CLICK_BOOK, { memberHash: h }), true);
  const s = db.stats.get();
  assert.equal(s.counts[EVENT.CLICK_BOOK], 2);
  assert.equal(s.uniqueBookClickers, 1);
});

test('statistiques : tests exclus, clics distincts des réservations confirmées', () => {
  const db = openDatabase(':memory:', { secret: 's' });
  db.events.record(EVENT.DM_SENT, { memberHash: 'a' });
  db.events.record(EVENT.DM_SENT, { source: 'test' });
  db.events.recordClick(EVENT.CLICK_BOOK, { memberHash: 'a' });
  db.events.recordClick(EVENT.CLICK_BOOK, { memberHash: 'b', source: 'pub' });
  db.events.recordClick(EVENT.CLICK_BOOK, { memberHash: 'c', source: 'test' });
  db.events.record(EVENT.BOOKING_CONFIRMED, { source: 'admin', detail: 'bruce' });
  db.events.record(EVENT.BOOKING_CONFIRMED, { source: 'admin', detail: 'bruce' });
  db.events.record(EVENT.BOOKING_CONFIRMED, { source: 'admin', detail: 'korp' });
  const s = db.stats.get();
  assert.equal(s.counts[EVENT.DM_SENT], 1);
  assert.equal(s.counts[EVENT.CLICK_BOOK], 2);
  assert.equal(s.uniqueBookClickers, 2);
  assert.deepEqual(s.bookClicksBySource, { dm: 1, pub: 1 });
  assert.deepEqual(s.bookingsByCoach, { bruce: 2, korp: 1 });
  assert.equal(s.testEvents, 2);
  assert.equal(db.events.removeLastBooking('bruce'), true);
  assert.equal(db.stats.get().bookingsByCoach.bruce, 1);
  assert.equal(db.events.removeLastBooking('obito'), false);
});

test('filtre par période', () => {
  let t = 10 * 86_400_000;
  const db = openDatabase(':memory:', { secret: 's', now: () => t });
  db.events.record(EVENT.MEMBER_NEW, { memberHash: 'old' });
  t += 8 * 86_400_000;
  db.events.record(EVENT.MEMBER_NEW, { memberHash: 'new' });
  assert.equal(db.stats.get({ since: t - 7 * 86_400_000 }).counts[EVENT.MEMBER_NEW], 1);
  assert.equal(db.stats.get().counts[EVENT.MEMBER_NEW], 2);
});

test('rotation circulaire des rendez-vous', () => {
  const db = openDatabase(':memory:', { secret: 's' });
  assert.deepEqual([0, 1, 2, 3].map(() => db.meta.nextRotation(3)), [0, 1, 2, 0]);
});

test('les statistiques et réglages survivent à un redémarrage', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ldo-'));
  const file = path.join(dir, 'bot.db');
  const db1 = openDatabase(file);
  const hash1 = db1.hashMember('42');
  db1.events.record(EVENT.MEMBER_NEW, { memberHash: hash1 });
  db1.settings.set('booking.generalUrl', 'https://cal.com/full-valu-e', 'admin');
  db1.close();

  const db2 = openDatabase(file);
  assert.equal(db2.stats.get().counts[EVENT.MEMBER_NEW], 1);
  assert.equal(db2.settings.all()['booking.generalUrl'], 'https://cal.com/full-valu-e');
  assert.equal(db2.hashMember('42'), hash1, 'la clé générée est réutilisée');
  db2.close();
  fs.rmSync(dir, { recursive: true, force: true });
});
