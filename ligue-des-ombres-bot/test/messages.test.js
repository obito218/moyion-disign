'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { ButtonStyle } = require('discord.js');
const { IDS, makeCtx, linkUrls, customIds } = require('./helpers');
const { LIMITS } = require('../src/config');
const { resolveBooking } = require('../src/services/booking');
const {
  welcomeMessage,
  discoverMessage,
  offersMessage,
  bookingMessage,
  communityMessage,
  publicFallbackMessage,
  embedLength,
} = require('../src/services/messages');

const withLinks = (cfg) => {
  cfg.booking.team[0].bookingUrl = 'https://calendly.com/bruce';
  cfg.booking.team[2].bookingUrl = 'https://calendly.com/korp';
  return cfg;
};

test("message d'accueil : texte, limites Discord et trois boutons", () => {
  const { cs } = makeCtx();
  const msg = welcomeMessage(cs);
  const e = msg.embeds[0].data;
  assert.equal(e.title, '🌑 BIENVENUE DANS LA LIGUE DES OMBRES');
  assert.ok(e.description.includes('communauté Discord gratuite'));
  assert.ok(e.description.includes('**FULL VALU-E**'));
  assert.ok(e.description.includes('BRUCE · OBITO · KORP'));
  assert.equal(e.footer.text, "Bienvenue dans la LIGUE DES OMBRES. 🌑  L'équipe FULL VALU-E.");
  assert.equal(e.color, 0x1fd86b);
  assert.ok(e.description.length <= LIMITS.description);
  assert.ok(embedLength(msg.embeds[0]) <= LIMITS.total);

  const buttons = msg.components[0].components.map((b) => b.data);
  assert.deepEqual(buttons.map((b) => b.label), ['Réserver mon appel', 'Découvrir FULL VALU-E', 'Accéder à la communauté']);
  assert.deepEqual(buttons.map((b) => b.custom_id), ['ldo:1:book:dm', 'ldo:1:discover:dm', 'ldo:1:community:dm']);
  assert.equal(buttons[0].style, ButtonStyle.Success);
});

test('réservation sans aucun lien : contacts de l’équipe, aucun lien inventé', () => {
  const { cs } = makeCtx();
  const res = resolveBooking(cs.get(), { nextRotation: () => 0 });
  assert.equal(res.type, 'contacts');
  const msg = bookingMessage(cs, res);
  assert.deepEqual(linkUrls(msg), []);
  assert.ok(msg.embeds[0].data.description.includes('**Bruce**'));
  assert.ok(msg.embeds[0].data.description.includes("n'est pas encore ouverte"));
});

test('réservation sans lien mais avec identifiants : mentions Discord', () => {
  const { cs } = makeCtx({ patch: (c) => { c.booking.team[0].discordId = IDS.bruce; return c; } });
  const msg = bookingMessage(cs, resolveBooking(cs.get(), { nextRotation: () => 0 }));
  assert.ok(msg.embeds[0].data.description.includes(`<@${IDS.bruce}> (Bruce)`));
});

test('mode choix : un bouton par membre qui a un lien, uniquement les liens configurés', () => {
  const { cs } = makeCtx({ patch: withLinks });
  const msg = bookingMessage(cs, resolveBooking(cs.get(), { nextRotation: () => 0 }));
  assert.deepEqual(linkUrls(msg), ['https://calendly.com/bruce', 'https://calendly.com/korp']);
  assert.deepEqual(msg.components[0].components.map((b) => b.data.label), ['Réserver avec Bruce', 'Réserver avec Korp']);
});

test('mode lien-unique et mode rotation', () => {
  const { cs } = makeCtx({ patch: (c) => { withLinks(c); c.booking.generalUrl = 'https://cal.com/full-valu-e'; c.booking.mode = 'lien-unique'; return c; } });
  assert.deepEqual(linkUrls(bookingMessage(cs, resolveBooking(cs.get(), { nextRotation: () => 0 }))), ['https://cal.com/full-valu-e']);

  const r = makeCtx({ patch: (c) => { withLinks(c); c.booking.mode = 'rotation'; return c; } });
  const res = resolveBooking(r.cs.get(), { nextRotation: () => 1 });
  assert.equal(res.member.name, 'Korp');
  assert.deepEqual(linkUrls(bookingMessage(r.cs, res)), ['https://calendly.com/korp']);
});

test('présentation FULL VALU-E : application annoncée comme en développement', () => {
  const { cs } = makeCtx();
  const msg = discoverMessage(cs);
  const fields = msg.embeds[0].data.fields;
  assert.ok(msg.embeds[0].data.description.includes('Notre vision'));
  assert.ok(fields.some((f) => f.value.includes('`TikTok Ads`')));
  assert.ok(fields.some((f) => f.value.includes('`Skills IA`')));
  assert.ok(fields.find((f) => f.name.includes("L'application")).value.includes('en développement'));
  assert.deepEqual(customIds(msg), ['ldo:1:book:dm', 'ldo:1:offers:dm']);
});

test('offres : prix, contenu et aucune promesse de gain', () => {
  const { cs } = makeCtx();
  const msg = offersMessage(cs);
  const json = JSON.stringify(msg.embeds[0].data);
  assert.ok(json.includes('699 €'));
  assert.ok(json.includes('1 299 €'));
  assert.ok(json.includes('Coaching individuel 1-to-1'));
  assert.ok(json.includes("Aucun résultat financier n'est garanti"));
  assert.ok(embedLength(msg.embeds[0]) <= LIMITS.total);
});

test('communauté : membre, ancien membre avec invitation, sans invitation', () => {
  const { cs } = makeCtx({ patch: (c) => { c.channels.welcome = IDS.welcomeChannel; c.channels.resources = IDS.resourcesChannel; c.links.inviteUrl = 'https://discord.gg/ligue'; return c; } });
  const member = communityMessage(cs, { isMember: true, guildId: IDS.guild });
  assert.ok(member.embeds[0].data.title.includes('Tu fais déjà partie'));
  assert.deepEqual(linkUrls(member), [`https://discord.com/channels/${IDS.guild}/${IDS.welcomeChannel}`, `https://discord.com/channels/${IDS.guild}/${IDS.resourcesChannel}`]);
  assert.deepEqual(linkUrls(communityMessage(cs, { isMember: false, guildId: IDS.guild })), ['https://discord.gg/ligue']);

  const { cs: noInvite } = makeCtx();
  const out = communityMessage(noInvite, { isMember: false, guildId: IDS.guild });
  assert.deepEqual(linkUrls(out), []);
  assert.ok(out.embeds[0].data.description.includes("lien d'invitation"));
});

test('message public de secours : discret, sans information commerciale, une seule mention', () => {
  const { cs } = makeCtx();
  const msg = publicFallbackMessage(cs, { memberId: IDS.member });
  assert.equal(msg.content, `<@${IDS.member}>`);
  assert.deepEqual(msg.allowedMentions, { users: [IDS.member] });
  const json = JSON.stringify(msg.embeds[0].data);
  assert.ok(!json.includes('699') && !json.includes('1 299') && !json.includes('Offre'));
  assert.deepEqual(customIds(msg), ['ldo:1:welcome:pub']);
});
