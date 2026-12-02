'use strict';

const { ActivityType } = require('discord.js');
const { validateConfig } = require('../config');
const { missingPermissions } = require('../services/permissions');

/** Vérifications au démarrage : serveur, salons configurés et permissions du bot. */
async function onReady(client, ctx) {
  const { logger, cs, guildId } = ctx;
  const cfg = cs.get();
  logger.info(`Connecté en tant que ${client.user.tag} sur ${client.guilds.cache.size} serveur(s).`);
  client.user.setPresence({ activities: [{ name: cfg.identity.serverName, type: ActivityType.Watching }], status: 'online' });

  const problems = [];
  const guild = guildId ? client.guilds.cache.get(guildId) : client.guilds.cache.first();
  if (!guild) {
    problems.push(guildId ? `Le bot n'est pas présent sur le serveur ${guildId} (DISCORD_GUILD_ID).` : "Le bot n'est présent sur aucun serveur.");
  } else {
    if (!guildId) problems.push('DISCORD_GUILD_ID non renseigné : le bot accueillera les membres de tous les serveurs où il est invité.');
    const me = guild.members.me ?? (await guild.members.fetchMe().catch(() => null));
    for (const [name, id] of Object.entries(cfg.channels)) {
      if (!id) continue;
      const channel = await guild.channels.fetch(id).catch(() => null);
      if (!channel) {
        problems.push(`Salon « ${name} » (${id}) introuvable sur ${guild.name}.`);
        continue;
      }
      const missing = me ? missingPermissions(channel, me) : [];
      if (missing.length) problems.push(`Salon « ${name} » : permissions manquantes (${missing.join(', ')}).`);
    }
  }

  const { warnings } = validateConfig(cfg);
  for (const p of problems) logger.warn(p);
  for (const w of warnings) logger.warn(w);
  logger.info(`Prêt. Les nouveaux membres de ${guild?.name ?? 'serveur inconnu'} recevront le message d'accueil.`);

  await ctx.logChannel?.send({
    title: '🌑 Bot démarré',
    description: [...problems, ...warnings].length ? [...problems, ...warnings].map((w) => `⚠️ ${w}`).join('\n') : 'Configuration complète. Accueil automatique actif.',
    color: problems.length ? 'black' : 'green',
  });
}

module.exports = { onReady };
