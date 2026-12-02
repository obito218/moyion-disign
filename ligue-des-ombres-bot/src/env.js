'use strict';

const path = require('node:path');
const dotenv = require('dotenv');

const ROOT = path.join(__dirname, '..');
const SNOWFLAKE = /^\d{17,20}$/;

/** Charge le fichier .env (jamais versionné) et renvoie les réglages sensibles. */
function loadEnv({ requireToken = true, requireClientId = false } = {}) {
  dotenv.config({ path: path.join(ROOT, '.env'), quiet: true });

  const env = {
    token: process.env.DISCORD_TOKEN?.trim() || '',
    clientId: process.env.DISCORD_CLIENT_ID?.trim() || '',
    guildId: process.env.DISCORD_GUILD_ID?.trim() || '',
    databasePath: path.resolve(ROOT, process.env.DATABASE_PATH?.trim() || 'data/ligue-des-ombres.db'),
    statsSecret: process.env.STATS_SECRET?.trim() || '',
  };

  const errors = [];
  if (requireToken && !env.token) errors.push('DISCORD_TOKEN manquant dans le fichier .env.');
  if (env.token && env.token.includes(' ')) errors.push('DISCORD_TOKEN contient un espace : recopie-le sans guillemets ni espace.');
  if (requireClientId && !SNOWFLAKE.test(env.clientId)) errors.push('DISCORD_CLIENT_ID manquant ou invalide dans le fichier .env.');
  if (env.guildId && !SNOWFLAKE.test(env.guildId)) errors.push('DISCORD_GUILD_ID invalide dans le fichier .env.');
  return { env, errors };
}

module.exports = { loadEnv, ROOT };
