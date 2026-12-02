'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { IDS, makeCtx, mockMember, mockChannel } = require('./helpers');
const { EVENT } = require('../src/database');

const withWelcomeChannel = (c) => { c.channels.welcome = IDS.welcomeChannel; return c; };

test('nouveau membre : un message privé avec les trois boutons', async () => {
  const { ctx, db, waits } = makeCtx();
  const member = mockMember(IDS.member);
  assert.equal(await ctx.welcome.handleMemberAdd(member), 'sent');
  assert.equal(member.dms.length, 1);
  assert.equal(member.dms[0].components[0].components.length, 3);
  const s = db.stats.get();
  assert.equal(s.counts[EVENT.MEMBER_NEW], 1);
  assert.equal(s.counts[EVENT.DM_SENT], 1);
  assert.equal(s.counts[EVENT.DM_FAILED], 0);
  assert.deepEqual(waits, [1500], 'délai anti-spam appliqué après chaque envoi');
});

test('messages privés fermés : compté en échec + message public discret + log', async () => {
  const { ctx, db, channels, logs } = makeCtx({ patch: withWelcomeChannel });
  const welcomeChannel = mockChannel(IDS.welcomeChannel);
  channels.set(IDS.welcomeChannel, welcomeChannel);
  const member = mockMember(IDS.member, { sendError: Object.assign(new Error('Cannot send messages to this user'), { code: 50007 }) });

  assert.equal(await ctx.welcome.handleMemberAdd(member), 'failed');
  const s = db.stats.get();
  assert.equal(s.counts[EVENT.DM_FAILED], 1);
  assert.equal(s.counts[EVENT.PUBLIC_FALLBACK], 1);
  assert.equal(welcomeChannel.sent.length, 1);
  assert.equal(welcomeChannel.sent[0].content, `<@${IDS.member}>`);
  assert.equal(logs.length, 1);
  assert.ok(logs[0].description.includes('messages privés fermés'));
  assert.ok(!logs[0].description.includes(IDS.member), 'pas d’identité du membre dans les logs par défaut');
});

test('messages privés fermés sans salon de bienvenue : pas de plantage', async () => {
  const { ctx, db } = makeCtx();
  const member = mockMember(IDS.member, { sendError: Object.assign(new Error('closed'), { code: 50007 }) });
  assert.equal(await ctx.welcome.handleMemberAdd(member), 'failed');
  assert.equal(db.stats.get().counts[EVENT.PUBLIC_FALLBACK], 0);
});

test('salon de bienvenue sans permission : pas de message public, pas de plantage', async () => {
  const { ctx, db, channels } = makeCtx({ patch: withWelcomeChannel });
  channels.set(IDS.welcomeChannel, mockChannel(IDS.welcomeChannel, { canSend: false }));
  const member = mockMember(IDS.member, { sendError: Object.assign(new Error('closed'), { code: 50007 }) });
  assert.equal(await ctx.welcome.handleMemberAdd(member), 'failed');
  assert.equal(db.stats.get().counts[EVENT.PUBLIC_FALLBACK], 0);
});

test('un membre qui revient ne reçoit pas un deuxième message', async () => {
  const { ctx, db } = makeCtx();
  const member = mockMember(IDS.member);
  await ctx.welcome.handleMemberAdd(member);
  assert.equal(await ctx.welcome.handleMemberAdd(member), 'skipped');
  assert.equal(member.dms.length, 1);
  const s = db.stats.get();
  assert.equal(s.counts[EVENT.MEMBER_NEW], 1);
  assert.equal(s.counts[EVENT.MEMBER_REJOIN], 1);
});

test('renvoi au retour si resendOnRejoin est activé', async () => {
  const { ctx } = makeCtx({ patch: (c) => { c.welcome.resendOnRejoin = true; return c; } });
  const member = mockMember(IDS.member);
  await ctx.welcome.handleMemberAdd(member);
  await ctx.welcome.handleMemberAdd(member);
  assert.equal(member.dms.length, 2);
});

test('événements en double simultanés : un seul message', async () => {
  const { ctx } = makeCtx();
  const member = mockMember(IDS.member);
  const results = await Promise.all([ctx.welcome.handleMemberAdd(member), ctx.welcome.handleMemberAdd(member)]);
  assert.equal(member.dms.length, 1);
  assert.ok(results.includes('duplicate'));
});

test('les bots et les autres serveurs sont ignorés', async () => {
  const { ctx, db } = makeCtx();
  assert.equal(await ctx.welcome.handleMemberAdd(mockMember(IDS.member, { bot: true })), 'ignored-bot');
  assert.equal(await ctx.welcome.handleMemberAdd(mockMember(IDS.member2, { guildId: '999999999999999999' })), 'ignored-guild');
  assert.equal(db.stats.get().counts[EVENT.MEMBER_NEW], 0);
});

test('accueil désactivé : arrivée comptée, aucun message', async () => {
  const { ctx, db } = makeCtx({ patch: (c) => { c.welcome.enabled = false; return c; } });
  const member = mockMember(IDS.member);
  assert.equal(await ctx.welcome.handleMemberAdd(member), 'disabled');
  assert.equal(member.dms.length, 0);
  assert.equal(db.stats.get().counts[EVENT.MEMBER_NEW], 1);
});

test('vague d’arrivées : les messages partent un par un, dans l’ordre', async () => {
  const { ctx, waits } = makeCtx();
  const members = [1, 2, 3, 4, 5].map((i) => mockMember(`70000000000000000${i}`));
  await Promise.all(members.map((m) => ctx.welcome.handleMemberAdd(m)));
  assert.ok(members.every((m) => m.dms.length === 1));
  assert.equal(waits.length, 5);
});
