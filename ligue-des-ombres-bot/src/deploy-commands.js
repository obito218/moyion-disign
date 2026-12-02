'use strict';

// Enregistre les commandes slash auprès de Discord.
//   npm run deploy               → sur le serveur DISCORD_GUILD_ID (immédiat)
//   npm run deploy -- --global   → sur tous les serveurs (jusqu'à 1 h de délai)
//   npm run deploy -- --dry-run  → affiche les commandes sans rien envoyer

const { REST, Routes } = require('discord.js');
const { loadEnv } = require('./env');
const { loadConfigFile, validateConfig } = require('./config');
const { commandPayloads } = require('./commands');

async function main() {
  const dryRun = process.argv.includes('--dry-run');
  const global = process.argv.includes('--global');

  const config = loadConfigFile();
  const { errors } = validateConfig(config);
  if (errors.length) throw new Error(`Configuration invalide :\n  - ${errors.join('\n  - ')}`);
  const payloads = commandPayloads(config);

  if (dryRun) {
    for (const p of payloads) console.log(`/${p.name} — ${p.description} (${p.options?.length ?? 0} option(s))`);
    console.log(`${payloads.length} commandes valides. Aucun envoi (--dry-run).`);
    return;
  }

  const { env, errors: envErrors } = loadEnv({ requireToken: true, requireClientId: true });
  if (envErrors.length) throw new Error(envErrors.join('\n'));
  if (!global && !env.guildId) throw new Error('DISCORD_GUILD_ID manquant : renseigne-le ou utilise --global.');

  const rest = new REST().setToken(env.token);
  const route = global ? Routes.applicationCommands(env.clientId) : Routes.applicationGuildCommands(env.clientId, env.guildId);
  const result = await rest.put(route, { body: payloads });
  console.log(`✅ ${result.length} commandes enregistrées ${global ? 'globalement' : `sur le serveur ${env.guildId}`}.`);
}

main().catch((err) => {
  console.error(`❌ ${err.message ?? err}`);
  process.exit(1);
});
