'use strict';

const { EVENT } = require('../database');
const { welcomeMessage, publicFallbackMessage } = require('./messages');
const { missingPermissions } = require('./permissions');

// Code renvoyé par Discord quand le membre n'accepte pas les messages privés.
const DM_CLOSED = 50007;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Accueil automatique des nouveaux membres.
 * - un seul message privé par membre (pas de renvoi s'il quitte puis revient, sauf réglage contraire) ;
 * - envois espacés pour ne jamais ressembler à du spam, même lors d'une vague d'arrivées ;
 * - si les messages privés sont fermés : message discret dans le salon de bienvenue.
 */
function createWelcomeService({ client, db, cs, logger, logChannel, guildId = null, wait = sleep }) {
  const inFlight = new Set();
  let queue = Promise.resolve();
  let pending = 0;

  function enqueue(task) {
    pending += 1;
    const run = queue.then(task).catch((err) => logger.error('Erreur dans la file d\'accueil :', err)).finally(async () => {
      await wait(cs.get().welcome.delayBetweenDmMs);
      pending -= 1;
    });
    queue = run;
    return run;
  }

  async function publicFallback(member) {
    const cfg = cs.get();
    if (!cfg.publicFallback.enabled || !cfg.channels.welcome) return false;
    const channel = await client.channels.fetch(cfg.channels.welcome).catch(() => null);
    if (!channel?.isTextBased?.() || !channel.guild) {
      logger.warn(`Salon de bienvenue ${cfg.channels.welcome} introuvable.`);
      return false;
    }
    const missing = missingPermissions(channel, channel.guild.members.me);
    if (missing.length) {
      logger.warn(`Permissions manquantes dans le salon de bienvenue : ${missing.join(', ')}`);
      return false;
    }
    const sent = await channel.send(publicFallbackMessage(cs, { memberId: member.id }));
    db.events.record(EVENT.PUBLIC_FALLBACK, { source: 'pub', memberHash: db.hashMember(member.id) });
    const minutes = cfg.publicFallback.deleteAfterMinutes;
    if (minutes > 0) {
      const timer = setTimeout(() => sent.delete().catch(() => {}), minutes * 60_000);
      timer.unref?.();
    }
    return true;
  }

  async function deliver(member, memberHash) {
    try {
      await member.send(welcomeMessage(cs, { source: 'dm', iconURL: member.guild.iconURL?.({ size: 256 }) ?? null }));
      db.members.setDmStatus(memberHash, 'sent');
      db.events.record(EVENT.DM_SENT, { memberHash });
      logger.info('Message d\'accueil envoyé à un nouveau membre.');
      return 'sent';
    } catch (err) {
      const closed = err?.code === DM_CLOSED;
      db.members.setDmStatus(memberHash, 'failed');
      db.events.record(EVENT.DM_FAILED, { memberHash, detail: closed ? 'dm_closed' : String(err?.code ?? 'error') });
      if (closed) logger.info('Messages privés fermés pour un nouveau membre.');
      else logger.error('Échec de l\'envoi du message d\'accueil :', err);

      const fallback = await publicFallback(member).catch((e) => {
        logger.warn('Échec du message de secours :', e);
        return false;
      });
      const who = cs.get().logs.mentionMembers ? `<@${member.id}>` : 'Un nouveau membre';
      await logChannel?.send({
        title: 'Message d\'accueil non délivré',
        description: `${who} ${closed ? 'a ses messages privés fermés' : `n'a pas pu être contacté (erreur ${err?.code ?? 'inconnue'})`}. ${
          fallback ? 'Message de secours publié dans le salon de bienvenue.' : 'Aucun message de secours publié.'
        }`,
        color: 'black',
      });
      return 'failed';
    }
  }

  async function handleMemberAdd(member) {
    if (member.user?.bot) return 'ignored-bot';
    if (guildId && member.guild?.id !== guildId) return 'ignored-guild';
    const memberHash = db.hashMember(member.id);
    if (inFlight.has(memberHash)) return 'duplicate';
    inFlight.add(memberHash);

    try {
      const { isNew, alreadyWelcomed } = db.members.recordJoin(memberHash);
      db.events.record(isNew ? EVENT.MEMBER_NEW : EVENT.MEMBER_REJOIN, { memberHash });

      const cfg = cs.get();
      if (!cfg.welcome.enabled) return 'disabled';
      if (alreadyWelcomed && !cfg.welcome.resendOnRejoin) {
        db.events.record(EVENT.DM_SKIPPED, { memberHash, detail: 'already_welcomed' });
        return 'skipped';
      }
      let result;
      await enqueue(async () => {
        result = await deliver(member, memberHash);
      });
      return result;
    } finally {
      inFlight.delete(memberHash);
    }
  }

  /** /test-bienvenue : envoie le message à l'administrateur, sans toucher aux statistiques. */
  async function sendTest(user, guild) {
    try {
      await user.send(welcomeMessage(cs, { source: 'test', iconURL: guild?.iconURL?.({ size: 256 }) ?? null }));
      db.events.record(EVENT.DM_SENT, { source: 'test' });
      return { ok: true };
    } catch (err) {
      return { ok: false, closed: err?.code === DM_CLOSED, code: err?.code };
    }
  }

  return { handleMemberAdd, sendTest, pending: () => pending, publicFallback };
}

module.exports = { createWelcomeService, DM_CLOSED };
