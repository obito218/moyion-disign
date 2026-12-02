'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { MessageFlags } = require('discord.js');
const { IDS, fakeToken, makeCtx, mockChannel, buttonInteraction, commandInteraction, modalInteraction, linkUrls, customIds } = require('./helpers');
const { handleInteraction } = require('../src/events/interactionCreate');
const { EVENT } = require('../src/database');

const twoLinks = (c) => {
  c.booking.team[0].bookingUrl = 'https://calendly.com/bruce';
  c.booking.team[1].bookingUrl = 'https://calendly.com/obito';
  return c;
};

// ---------- Boutons ----------

test('bouton Réserver (message privé) : réponse visible dans la conversation, clic compté', async () => {
  const { ctx, db, logs } = makeCtx({ patch: twoLinks });
  const i = buttonInteraction('ldo:1:book:dm');
  await handleInteraction(i, ctx);
  assert.equal(i.calls.reply.length, 1);
  assert.equal(i.calls.reply[0].flags, undefined);
  assert.deepEqual(linkUrls(i.calls.reply[0]), ['https://calendly.com/bruce', 'https://calendly.com/obito']);
  assert.equal(db.stats.get().counts[EVENT.CLICK_BOOK], 1);
  assert.equal(logs.length, 1);
  assert.ok(logs[0].description.includes("n'est pas un rendez-vous confirmé"));
});

test('bouton Réserver sur le serveur : réponse visible par le seul membre', async () => {
  const { ctx } = makeCtx();
  const i = buttonInteraction('ldo:1:book:pub', { inGuild: true, guild: { iconURL: () => null } });
  await handleInteraction(i, ctx);
  assert.equal(i.calls.reply[0].flags, MessageFlags.Ephemeral);
});

test('rotation : chaque membre garde le même interlocuteur', async () => {
  const { ctx } = makeCtx({ patch: (c) => { twoLinks(c); c.booking.mode = 'rotation'; return c; } });
  const click = async (userId) => {
    const i = buttonInteraction('ldo:1:book:dm', { userId });
    await handleInteraction(i, ctx);
    return linkUrls(i.calls.reply[0])[0];
  };
  const first = await click(IDS.member);
  assert.equal(await click(IDS.member), first);
  const second = await click(IDS.member2);
  assert.notEqual(second, first);
});

test('boutons Découvrir, Offres et message de secours', async () => {
  const { ctx, db } = makeCtx();
  const discover = buttonInteraction('ldo:1:discover:dm');
  await handleInteraction(discover, ctx);
  assert.ok(discover.calls.reply[0].embeds[0].data.title.includes('FULL VALU-E'));
  assert.deepEqual(customIds(discover.calls.reply[0]), ['ldo:1:book:dm', 'ldo:1:offers:dm']);

  const offers = buttonInteraction('ldo:1:offers:dm');
  await handleInteraction(offers, ctx);
  assert.ok(JSON.stringify(offers.calls.reply[0].embeds[0].data).includes('1 299 €'));

  const show = buttonInteraction('ldo:1:welcome:pub', { inGuild: true, guild: { iconURL: () => null } });
  await handleInteraction(show, ctx);
  assert.equal(show.calls.reply[0].flags, MessageFlags.Ephemeral);
  assert.deepEqual(customIds(show.calls.reply[0]), ['ldo:1:book:pub', 'ldo:1:discover:pub', 'ldo:1:community:pub']);

  const c = db.stats.get().counts;
  assert.equal(c[EVENT.CLICK_DISCOVER], 1);
  assert.equal(c[EVENT.CLICK_OFFERS], 1);
  assert.equal(c[EVENT.CLICK_SHOW_WELCOME], 1);
});

test('bouton Communauté : membre du serveur ou non', async () => {
  const { ctx, db, guildMembers } = makeCtx({ patch: (c) => { c.links.inviteUrl = 'https://discord.gg/ligue'; c.channels.welcome = IDS.welcomeChannel; return c; } });
  guildMembers.add(IDS.member);
  const inServer = buttonInteraction('ldo:1:community:dm', { userId: IDS.member });
  await handleInteraction(inServer, ctx);
  assert.equal(inServer.calls.deferReply.length, 1);
  assert.ok(inServer.calls.editReply[0].embeds[0].data.title.includes('Tu fais déjà partie'));

  const left = buttonInteraction('ldo:1:community:dm', { userId: IDS.member2 });
  await handleInteraction(left, ctx);
  assert.deepEqual(linkUrls(left.calls.editReply[0]), ['https://discord.gg/ligue']);
  assert.equal(db.stats.get().counts[EVENT.CLICK_COMMUNITY], 2);
});

test('les clics issus de /test-bienvenue ne sont pas comptés', async () => {
  const { ctx, db } = makeCtx();
  await handleInteraction(buttonInteraction('ldo:1:book:test'), ctx);
  await handleInteraction(buttonInteraction('ldo:1:discover:test'), ctx);
  const s = db.stats.get();
  assert.equal(s.counts[EVENT.CLICK_BOOK], 0);
  assert.equal(s.counts[EVENT.CLICK_DISCOVER], 0);
  assert.equal(s.testEvents, 2);
});

test('bouton expiré : message clair + boutons à jour ; bouton étranger ignoré', async () => {
  const { ctx } = makeCtx();
  const old = buttonInteraction('ldo:0:book:dm');
  await handleInteraction(old, ctx);
  assert.ok(old.calls.reply[0].embeds[0].data.description.includes('expiré'));
  assert.deepEqual(customIds(old.calls.reply[0]), ['ldo:1:book:dm', 'ldo:1:discover:dm', 'ldo:1:community:dm']);

  const foreign = buttonInteraction('autre-bot:truc');
  await handleInteraction(foreign, ctx);
  assert.equal(foreign.calls.reply.length, 0);
});

test('une erreur interne renvoie un message propre au lieu de planter', async () => {
  const { ctx } = makeCtx();
  const i = buttonInteraction('ldo:1:discover:dm');
  let first = true;
  i.reply = async function (p) {
    if (first) {
      first = false;
      throw new Error('panne simulée');
    }
    i.calls.reply.push(p);
  };
  await handleInteraction(i, ctx);
  assert.ok(i.calls.reply[0].content.includes('erreur est survenue'));
  assert.ok(ctx.logger.lines.some(([lvl, msg]) => lvl === 'error' && msg.includes('panne simulée')));
});

test('interaction expirée (code 10062) : ignorée sans réponse', async () => {
  const { ctx } = makeCtx();
  const i = buttonInteraction('ldo:1:discover:dm');
  i.reply = async () => {
    throw Object.assign(new Error('Unknown interaction'), { code: 10062 });
  };
  await handleInteraction(i, ctx);
  assert.ok(ctx.logger.lines.some(([lvl]) => lvl === 'warn'));
});

// ---------- Commandes administrateur ----------

test('les commandes sont refusées aux non-administrateurs', async () => {
  const { ctx } = makeCtx();
  const i = commandInteraction('statistiques', {}, { admin: false });
  await handleInteraction(i, ctx);
  assert.ok(i.calls.reply[0].content.includes('réservée aux administrateurs'));
  assert.equal(i.calls.reply[0].flags, MessageFlags.Ephemeral);
});

test('un rôle listé dans admins.roleIds donne accès aux commandes', async () => {
  const roleId = '900000000000000001';
  const { ctx } = makeCtx({ patch: (c) => { c.admins.roleIds = [roleId]; return c; } });
  const i = commandInteraction('statistiques', {}, { admin: false, roles: [roleId] });
  await handleInteraction(i, ctx);
  assert.ok(i.calls.reply[0].embeds[0].data.title.includes('Statistiques'));
});

test('/statistiques distingue les clics des réservations confirmées', async () => {
  const { ctx, db } = makeCtx();
  db.events.record(EVENT.DM_SENT, { memberHash: 'a' });
  db.events.recordClick(EVENT.CLICK_BOOK, { memberHash: 'a' });
  await handleInteraction(commandInteraction('reservation-confirmee', { membre_equipe: 'obito' }), ctx);
  const i = commandInteraction('statistiques', { periode: '30' });
  await handleInteraction(i, ctx);
  const fields = i.calls.reply[0].embeds[0].data.fields;
  assert.ok(fields.find((f) => f.name === 'Clics sur les boutons').value.includes('Réserver mon appel : **1**'));
  assert.ok(fields.find((f) => f.name === 'Réservations confirmées').value.includes('Total : **1**'));
  assert.ok(fields.find((f) => f.name === 'Réservations confirmées').value.includes('Obito 1'));
  assert.ok(i.calls.reply[0].embeds[0].data.footer.text.includes("n'est pas un rendez-vous pris"));
});

test('/reservation-confirmee annuler retire la dernière saisie', async () => {
  const { ctx, db } = makeCtx();
  await handleInteraction(commandInteraction('reservation-confirmee', { membre_equipe: 'korp' }), ctx);
  const i = commandInteraction('reservation-confirmee', { membre_equipe: 'korp', annuler: true });
  await handleInteraction(i, ctx);
  assert.ok(i.calls.reply[0].content.includes('retirée'));
  assert.equal(db.stats.get().bookingsByCoach.korp, undefined);
});

test('/modifier-reservation : lien refusé s’il n’est pas https, enregistré sinon', async () => {
  const { ctx, cs, logs } = makeCtx();
  const bad = commandInteraction('modifier-reservation', { cible: 'bruce', lien: 'calendly.com/bruce' });
  await handleInteraction(bad, ctx);
  assert.ok(bad.calls.reply[0].content.includes('https://'));
  assert.equal(cs.teamMember('bruce').bookingUrl, '');

  const good = commandInteraction('modifier-reservation', { cible: 'bruce', lien: 'https://calendly.com/bruce', mode: 'rotation' });
  await handleInteraction(good, ctx);
  assert.equal(cs.teamMember('bruce').bookingUrl, 'https://calendly.com/bruce');
  assert.equal(cs.get().booking.mode, 'rotation');
  assert.equal(logs.length, 1);

  const reset = commandInteraction('modifier-reservation', { cible: 'bruce', action: 'reinitialiser' });
  await handleInteraction(reset, ctx);
  assert.equal(cs.teamMember('bruce').bookingUrl, '');

  const general = commandInteraction('modifier-reservation', { cible: 'general', lien: 'https://cal.com/full-valu-e' });
  await handleInteraction(general, ctx);
  assert.equal(cs.get().booking.generalUrl, 'https://cal.com/full-valu-e');
});

test('/modifier-message : formulaire pré-rempli puis enregistrement', async () => {
  const { ctx, cs } = makeCtx();
  const cmd = commandInteraction('modifier-message', {});
  await handleInteraction(cmd, ctx);
  const modal = cmd.calls.showModal[0].toJSON();
  assert.equal(modal.custom_id, 'ldo:1:modal:modifier-message');
  assert.ok(JSON.stringify(modal).includes('communauté Discord gratuite'));

  const submit = modalInteraction('ldo:1:modal:modifier-message', { title: 'Bienvenue {server}', body: 'Salut ! Découvre {brand}.' });
  await handleInteraction(submit, ctx);
  assert.equal(cs.get().welcome.body, 'Salut ! Découvre {brand}.');
  assert.equal(submit.calls.reply[0].embeds[0].data.description, 'Salut ! Découvre FULL VALU-E.');

  const reset = commandInteraction('modifier-message', { action: 'reinitialiser' });
  await handleInteraction(reset, ctx);
  assert.ok(Array.isArray(cs.get().welcome.body));
});

test('/modifier-message : titre trop long refusé, rien n’est enregistré', async () => {
  const { ctx, cs } = makeCtx();
  const submit = modalInteraction('ldo:1:modal:modifier-message', { title: 'x'.repeat(300), body: 'ok' });
  await handleInteraction(submit, ctx);
  assert.ok(submit.calls.reply[0].content.includes('titre'));
  assert.ok(Array.isArray(cs.get().welcome.body));
});

test('/config n’affiche jamais le token', async () => {
  const fake = fakeToken();
  process.env.DISCORD_TOKEN = fake;
  const { ctx } = makeCtx();
  const i = commandInteraction('config', {});
  await handleInteraction(i, ctx);
  const json = JSON.stringify(i.calls.reply[0]);
  assert.ok(json.includes('Configuration du bot'));
  assert.ok(!json.includes(fake));
  delete process.env.DISCORD_TOKEN;
});

test('/test-bienvenue : en privé (non compté) ou ici en aperçu', async () => {
  const { ctx, db } = makeCtx();
  const dm = commandInteraction('test-bienvenue', {});
  await handleInteraction(dm, ctx);
  assert.ok(dm.calls.reply[0].content.includes('envoyé en privé'));
  assert.equal(db.stats.get().counts[EVENT.DM_SENT], 0);

  const here = commandInteraction('test-bienvenue', { mode: 'ici' });
  await handleInteraction(here, ctx);
  assert.deepEqual(customIds(here.calls.reply[0]), ['ldo:1:book:test', 'ldo:1:discover:test', 'ldo:1:community:test']);

  const closed = commandInteraction('test-bienvenue', {});
  closed.user.send = async () => {
    throw Object.assign(new Error('closed'), { code: 50007 });
  };
  await handleInteraction(closed, ctx);
  assert.ok(closed.calls.reply[0].content.includes('messages privés sont fermés'));
});

test('/offres : aperçu privé ou publication avec bouton de réservation', async () => {
  const { ctx } = makeCtx();
  const preview = commandInteraction('offres', {});
  await handleInteraction(preview, ctx);
  assert.equal(preview.calls.reply[0].flags, MessageFlags.Ephemeral);

  const channel = mockChannel(IDS.annChannel);
  const pub = commandInteraction('offres', { publier: true }, { channel });
  await handleInteraction(pub, ctx);
  assert.equal(channel.sent.length, 1);
  assert.deepEqual(customIds(channel.sent[0]), ['ldo:1:book:ann']);
  assert.deepEqual(channel.sent[0].allowedMentions, { parse: [] });
});

test('/annonce : salon requis, formulaire, publication sans mention', async () => {
  const { ctx, channels, guild } = makeCtx();
  const noChannel = commandInteraction('annonce', {}, { guild });
  await handleInteraction(noChannel, ctx);
  assert.ok(noChannel.calls.reply[0].content.includes('Choisis un salon'));

  const channel = mockChannel(IDS.annChannel, { name: 'annonces' });
  channels.set(IDS.annChannel, channel);
  const cmd = commandInteraction('annonce', { salon: channel, bouton_reservation: true }, { guild });
  await handleInteraction(cmd, ctx);
  assert.equal(cmd.calls.showModal[0].toJSON().custom_id, `ldo:1:modal:annonce:${IDS.annChannel}:1`);

  const submit = modalInteraction(`ldo:1:modal:annonce:${IDS.annChannel}:1`, { title: 'Live jeudi', message: 'Live à 20 h @everyone' }, { guild });
  await handleInteraction(submit, ctx);
  assert.equal(channel.sent.length, 1);
  assert.deepEqual(channel.sent[0].allowedMentions, { parse: [] }, '@everyone ne notifie personne');
  assert.equal(channel.sent[0].embeds[0].data.title, 'Live jeudi');
  assert.deepEqual(customIds(channel.sent[0]), ['ldo:1:book:ann']);
});

test('formulaire expiré (ancienne version)', async () => {
  const { ctx } = makeCtx();
  const submit = modalInteraction('ldo:0:modal:modifier-message', { title: 'a', body: 'b' });
  await handleInteraction(submit, ctx);
  assert.ok(submit.calls.reply[0].content.includes('expiré'));
});
