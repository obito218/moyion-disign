'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { PermissionFlagsBits } = require('discord.js');
const { loadConfigFile } = require('../src/config');
const { commandPayloads } = require('../src/commands');
const { createLogger, redact } = require('../src/services/logger');
const { fakeToken } = require('./helpers');

test('les 8 commandes sont valides, réservées aux administrateurs et au serveur', () => {
  const payloads = commandPayloads(loadConfigFile());
  assert.deepEqual(payloads.map((p) => p.name).sort(), [
    'annonce',
    'config',
    'modifier-message',
    'modifier-reservation',
    'offres',
    'reservation-confirmee',
    'statistiques',
    'test-bienvenue',
  ]);
  for (const p of payloads) {
    assert.equal(p.default_member_permissions, String(PermissionFlagsBits.Administrator), p.name);
    assert.deepEqual(p.contexts, [0], p.name);
  }
  const reservation = payloads.find((p) => p.name === 'modifier-reservation');
  assert.deepEqual(reservation.options[0].choices.map((c) => c.value), ['general', 'bruce', 'obito', 'korp']);
});

test('le token est masqué dans les logs', () => {
  const token = fakeToken();
  process.env.DISCORD_TOKEN = token;
  const lines = [];
  const logger = createLogger({ sink: { log: (l) => lines.push(l), warn: (l) => lines.push(l), error: (l) => lines.push(l) } });
  logger.error('échec avec', token, new Error(`erreur ${token}`));
  assert.ok(!lines.join('\n').includes(token));
  assert.ok(lines[0].includes('[TOKEN MASQUÉ]'));
  delete process.env.DISCORD_TOKEN;
  // Un token inconnu du processus est aussi masqué grâce à sa forme.
  assert.ok(!redact(`Bot ${fakeToken('GxYzA')}`).includes('GxYzAE'));
});
