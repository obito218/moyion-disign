'use strict';

// Vérifie la configuration sans se connecter à Discord : npm run check

const fs = require('node:fs');
const path = require('node:path');
const { loadEnv, ROOT } = require('./env');
const { loadConfigFile, validateConfig } = require('./config');

const envPath = path.join(ROOT, '.env');
console.log(fs.existsSync(envPath) ? '✅ Fichier .env trouvé' : '⚠️ Fichier .env absent : copie .env.example en .env');

const { env, errors: envErrors } = loadEnv({ requireToken: false });
console.log(`${env.token ? '✅' : '❌'} DISCORD_TOKEN ${env.token ? 'renseigné (valeur masquée)' : 'manquant'}`);
console.log(`${env.clientId ? '✅' : '⚠️'} DISCORD_CLIENT_ID ${env.clientId || 'manquant (nécessaire pour npm run deploy)'}`);
console.log(`${env.guildId ? '✅' : '⚠️'} DISCORD_GUILD_ID ${env.guildId || 'manquant'}`);
console.log(`${env.statsSecret ? '✅' : '⚠️'} STATS_SECRET ${env.statsSecret ? 'renseigné' : 'absent (une clé sera générée dans la base)'}`);
for (const e of envErrors) console.log(`❌ ${e}`);

let config;
try {
  config = loadConfigFile();
} catch (err) {
  console.log(`❌ ${err.message}`);
  process.exit(1);
}
const { errors, warnings } = validateConfig(config);
for (const e of errors) console.log(`❌ ${e}`);
for (const w of warnings) console.log(`⚠️ ${w}`);
const blocking = errors.length + envErrors.length + (env.token ? 0 : 1);
console.log(blocking ? '\n❌ Configuration à corriger avant de lancer le bot.' : '\n✅ Configuration valide : tu peux lancer npm start.');
process.exit(blocking ? 1 : 0);
