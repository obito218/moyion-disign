'use strict';

const { Client, Events, GatewayIntentBits } = require('discord.js');
const { loadEnv } = require('./env');
const { loadConfigFile, validateConfig, createConfigService } = require('./config');
const { openDatabase } = require('./database');
const { createLogger } = require('./services/logger');
const { createLogChannel } = require('./services/logChannel');
const { createWelcomeService } = require('./services/welcome');
const { onReady } = require('./events/ready');
const { onGuildMemberAdd } = require('./events/guildMemberAdd');
const { handleInteraction } = require('./events/interactionCreate');

const logger = createLogger();
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function fail(lines) {
  for (const line of [].concat(lines)) logger.error(line);
  process.exit(1);
}

async function login(client, token) {
  for (let attempt = 1; ; attempt += 1) {
    try {
      await client.login(token);
      return;
    } catch (err) {
      const message = String(err?.message ?? err);
      if (err?.code === 'TokenInvalid' || /invalid token/i.test(message)) {
        fail('Token Discord refusé. Vérifie DISCORD_TOKEN dans .env (Developer Portal > Bot > Reset Token).');
      }
      if (/disallowed intents/i.test(message) || err?.code === 4014) {
        fail('Intent privilégié refusé : active « Server Members Intent » dans Developer Portal > Bot > Privileged Gateway Intents.');
      }
      if (attempt >= 5) fail(['Connexion à Discord impossible après 5 tentatives.', err]);
      const delay = Math.min(60_000, 5_000 * 2 ** (attempt - 1));
      logger.warn(`Connexion échouée (tentative ${attempt}/5), nouvel essai dans ${delay / 1000} s :`, err);
      await sleep(delay);
    }
  }
}

async function main() {
  const { env, errors: envErrors } = loadEnv();
  if (envErrors.length) fail(envErrors);

  const baseConfig = loadConfigFile();
  const { errors, warnings } = validateConfig(baseConfig);
  if (errors.length) fail(['Configuration invalide (src/config/config.json) :', ...errors.map((e) => `  - ${e}`)]);
  for (const w of warnings) logger.warn(w);

  const db = openDatabase(env.databasePath, { secret: env.statsSecret || undefined });
  if (!env.statsSecret) logger.warn('STATS_SECRET absent du .env : une clé de pseudonymisation a été générée et stockée dans la base.');
  const cs = createConfigService(baseConfig, db.settings);
  const effective = validateConfig(cs.get());
  if (effective.errors.length) logger.warn('Des réglages modifiés par commande sont invalides :', effective.errors.join(' | '));

  const client = new Client({
    // GuildMembers est un intent privilégié : il permet de détecter les arrivées.
    intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMembers],
    allowedMentions: { parse: [] },
    failIfNotExists: false,
  });

  const ctx = { client, db, cs, logger, guildId: env.guildId || null };
  ctx.logChannel = createLogChannel({ client, cs, logger });
  ctx.welcome = createWelcomeService({ client, db, cs, logger, logChannel: ctx.logChannel, guildId: ctx.guildId });

  client.once(Events.ClientReady, (c) => onReady(c, ctx).catch((err) => logger.error('Erreur au démarrage :', err)));
  client.on(Events.GuildMemberAdd, (member) => onGuildMemberAdd(member, ctx));
  client.on(Events.InteractionCreate, (interaction) => handleInteraction(interaction, ctx));

  // discord.js se reconnecte seul : on se contente de tracer les coupures.
  client.on(Events.ShardDisconnect, (event, id) => logger.warn(`Connexion ${id} fermée (code ${event?.code}).`));
  client.on(Events.ShardReconnecting, (id) => logger.warn(`Reconnexion en cours (connexion ${id})…`));
  client.on(Events.ShardResume, (id, replayed) => logger.info(`Connexion ${id} rétablie (${replayed} événements rejoués).`));
  client.on(Events.ShardError, (err, id) => logger.error(`Erreur réseau (connexion ${id}) :`, err));
  client.on(Events.Error, (err) => logger.error('Erreur du client Discord :', err));
  client.on(Events.Warn, (msg) => logger.warn(msg));

  let stopping = false;
  const shutdown = async (signal) => {
    if (stopping) return;
    stopping = true;
    logger.info(`Arrêt demandé (${signal}). Fermeture propre…`);
    await client.destroy().catch(() => {});
    db.close();
    process.exit(0);
  };
  process.on('SIGINT', () => shutdown('SIGINT'));
  process.on('SIGTERM', () => shutdown('SIGTERM'));
  process.on('unhandledRejection', (err) => logger.error('Promesse rejetée non gérée :', err));
  process.on('uncaughtException', (err) => {
    logger.error('Exception non gérée, arrêt du bot :', err);
    try {
      db.close();
    } finally {
      process.exit(1);
    }
  });

  await login(client, env.token);
}

main().catch((err) => fail(['Démarrage impossible :', err]));
