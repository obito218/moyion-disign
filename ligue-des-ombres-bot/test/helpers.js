'use strict';

// Faux objets Discord pour tester la logique du bot sans connexion réseau.

const { loadConfigFile, createConfigService } = require('../src/config');
const { openDatabase } = require('../src/database');
const { createWelcomeService } = require('../src/services/welcome');

const IDS = {
  guild: '111111111111111111',
  welcomeChannel: '222222222222222222',
  logsChannel: '333333333333333333',
  resourcesChannel: '444444444444444444',
  annChannel: '555555555555555555',
  bruce: '600000000000000001',
  obito: '600000000000000002',
  korp: '600000000000000003',
  member: '700000000000000001',
  member2: '700000000000000002',
  admin: '800000000000000001',
};

function silentLogger() {
  const lines = [];
  const push = (lvl) => (...a) => lines.push([lvl, a.map(String).join(' ')]);
  return { lines, debug: push('debug'), info: push('info'), warn: push('warn'), error: push('error') };
}

function mockChannel(id, { name = 'salon', guildId = IDS.guild, canSend = true } = {}) {
  const sent = [];
  return {
    id,
    name,
    guildId,
    sent,
    guild: { id: guildId, members: { me: { id: 'bot' } } },
    isTextBased: () => true,
    permissionsFor: () => ({ has: () => canSend }),
    send: async (payload) => {
      sent.push(payload);
      return { delete: async () => {}, url: `https://discord.com/channels/${guildId}/${id}/999` };
    },
  };
}

function makeCtx({ patch = (c) => c, now } = {}) {
  const base = patch(structuredClone(loadConfigFile()));
  const db = openDatabase(':memory:', { secret: 'secret-de-test', ...(now ? { now } : {}) });
  const cs = createConfigService(base, db.settings);
  const logger = silentLogger();
  const logs = [];
  const logChannel = { send: async (entry) => logs.push(entry) };
  const channels = new Map();
  const guildMembers = new Set();
  const guild = {
    id: IDS.guild,
    name: 'LIGUE DES OMBRES',
    iconURL: () => null,
    members: {
      me: { id: 'bot' },
      fetch: async (id) => {
        if (!guildMembers.has(id)) throw Object.assign(new Error('Unknown Member'), { code: 10007 });
        return { id };
      },
    },
    channels: { cache: channels, fetch: async (id) => channels.get(id) ?? null },
  };
  const client = {
    channels: { fetch: async (id) => channels.get(id) ?? null },
    guilds: { cache: new Map([[IDS.guild, guild]]), fetch: async () => guild },
  };
  const waits = [];
  const ctx = { client, db, cs, logger, logChannel, guildId: IDS.guild };
  ctx.welcome = createWelcomeService({ client, db, cs, logger, logChannel, guildId: IDS.guild, wait: async (ms) => waits.push(ms) });
  return { ctx, db, cs, logs, channels, guild, guildMembers, waits };
}

function mockMember(id, { bot = false, guildId = IDS.guild, sendError = null } = {}) {
  const dms = [];
  return {
    id,
    dms,
    user: { id, bot },
    guild: { id: guildId, iconURL: () => null },
    send: async (payload) => {
      if (sendError) throw sendError;
      dms.push(payload);
      return {};
    },
  };
}

function baseInteraction({ userId = IDS.member, inGuild = false, guild = null }) {
  const calls = { reply: [], deferReply: [], editReply: [], followUp: [], showModal: [] };
  return {
    calls,
    user: { id: userId, send: async () => ({}) },
    guildId: inGuild ? IDS.guild : null,
    guild: inGuild ? guild : null,
    deferred: false,
    replied: false,
    inGuild: () => inGuild,
    isButton: () => false,
    isChatInputCommand: () => false,
    isModalSubmit: () => false,
    async reply(p) {
      this.replied = true;
      calls.reply.push(p);
    },
    async deferReply(p) {
      this.deferred = true;
      calls.deferReply.push(p);
    },
    async editReply(p) {
      calls.editReply.push(p);
    },
    async followUp(p) {
      calls.followUp.push(p);
    },
    async showModal(m) {
      calls.showModal.push(m);
    },
  };
}

function buttonInteraction(customId, opts = {}) {
  return { ...baseInteraction(opts), customId, isButton: () => true };
}

function commandInteraction(commandName, options = {}, { admin = true, roles = [], userId = IDS.admin, guild, channel } = {}) {
  return {
    ...baseInteraction({ userId, inGuild: true, guild }),
    commandName,
    channel,
    isChatInputCommand: () => true,
    memberPermissions: { has: () => admin },
    member: { roles },
    options: {
      getString: (n) => options[n] ?? null,
      getBoolean: (n) => options[n] ?? null,
      getChannel: (n) => options[n] ?? null,
    },
  };
}

function modalInteraction(customId, fields, { admin = true, guild } = {}) {
  return {
    ...baseInteraction({ userId: IDS.admin, inGuild: true, guild }),
    customId,
    isModalSubmit: () => true,
    memberPermissions: { has: () => admin },
    member: { roles: [] },
    fields: { getTextInputValue: (id) => fields[id] ?? '' },
  };
}

/** Faux token au format Discord, assemblé à l'exécution pour ne jamais figurer en clair dans le dépôt. */
function fakeToken(seed = 'Gabcd') {
  return ['MTIzNDU2Nzg5MDEyMzQ1Njc4', `${seed}E`, 'abcdefghijklmnopqrstuvwxyz0123'].join('.');
}

/** Tous les liens présents dans les boutons d'un message. */
function linkUrls(payload) {
  return (payload.components ?? []).flatMap((row) => row.components.map((c) => c.data.url).filter(Boolean));
}

function customIds(payload) {
  return (payload.components ?? []).flatMap((row) => row.components.map((c) => c.data.custom_id).filter(Boolean));
}

module.exports = { IDS, fakeToken, makeCtx, mockMember, mockChannel, buttonInteraction, commandInteraction, modalInteraction, linkUrls, customIds };
