'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { loadConfigFile, validateConfig, render, applyOverrides, isOverridableKey, isHttpsUrl } = require('../src/config');

const base = () => structuredClone(loadConfigFile());

test('config.json livré est valide', () => {
  const { errors } = validateConfig(base());
  assert.deepEqual(errors, []);
});

test('les variables {server}, {brand} et {team} sont remplacées', () => {
  const cfg = base();
  const vars = { server: cfg.identity.serverName, brand: cfg.identity.brandName, team: cfg.booking.team.map((m) => m.name.toUpperCase()).join(' · ') };
  assert.equal(render('Bienvenue dans la {server} · {brand} · {team} · {inconnu}', vars), 'Bienvenue dans la LIGUE DES OMBRES · FULL VALU-E · BRUCE · OBITO · KORP · {inconnu}');
  assert.equal(render(['a', 'b'], {}), 'a\nb');
});

test('les liens non https et les réglages incohérents sont refusés', () => {
  const cfg = base();
  cfg.booking.generalUrl = 'http://calendly.com/x';
  cfg.booking.team[0].bookingUrl = 'pas-un-lien';
  cfg.booking.mode = 'hasard';
  cfg.colors.green = 'vert';
  cfg.booking.team[1].key = 'bruce';
  cfg.channels.logs = '123';
  const { errors } = validateConfig(cfg);
  assert.ok(errors.some((e) => e.includes('booking.generalUrl')));
  assert.ok(errors.some((e) => e.includes('booking.team[0].bookingUrl')));
  assert.ok(errors.some((e) => e.includes('booking.mode')));
  assert.ok(errors.some((e) => e.includes('colors.green')));
  assert.ok(errors.some((e) => e.includes('en double')));
  assert.ok(errors.some((e) => e.includes('channels.logs')));
});

test("l'absence de lien de réservation est signalée sans bloquer le démarrage", () => {
  const { errors, warnings } = validateConfig(base());
  assert.equal(errors.length, 0);
  assert.ok(warnings.some((w) => w.includes('Aucun lien de réservation')));
});

test('isHttpsUrl', () => {
  assert.equal(isHttpsUrl('https://calendly.com/full-valu-e/appel'), true);
  assert.equal(isHttpsUrl('http://calendly.com'), false);
  assert.equal(isHttpsUrl('javascript:alert(1)'), false);
  assert.equal(isHttpsUrl(''), false);
});

test('les surcharges de commande s’appliquent sans modifier config.json', () => {
  const cfg = base();
  const out = applyOverrides(cfg, {
    'welcome.body': 'Nouveau texte',
    'booking.teamUrl.obito': 'https://cal.com/obito',
    'booking.mode': 'rotation',
    'booking.teamUrl.inconnu': 'https://x.y',
  });
  assert.equal(out.welcome.body, 'Nouveau texte');
  assert.equal(out.booking.team.find((m) => m.key === 'obito').bookingUrl, 'https://cal.com/obito');
  assert.equal(out.booking.mode, 'rotation');
  assert.notEqual(cfg.welcome.body, 'Nouveau texte');
});

test('seules les clés prévues peuvent être modifiées par commande', () => {
  assert.equal(isOverridableKey('welcome.body'), true);
  assert.equal(isOverridableKey('booking.teamUrl.korp'), true);
  assert.equal(isOverridableKey('identity.brandName'), false);
  assert.equal(isOverridableKey('__proto__'), false);
});
