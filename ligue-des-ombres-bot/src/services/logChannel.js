'use strict';

const { EmbedBuilder } = require('discord.js');
const { missingPermissions } = require('./permissions');

/** Envoie les événements importants dans le salon privé de logs (s'il est configuré). */
function createLogChannel({ client, cs, logger }) {
  let warned = false;

  async function resolveChannel() {
    const id = cs.get().channels.logs;
    if (!id) return null;
    const channel = await client.channels.fetch(id).catch(() => null);
    if (!channel?.isTextBased?.() || !channel.guild) {
      if (!warned) logger.warn(`Salon de logs ${id} introuvable ou non textuel.`);
      warned = true;
      return null;
    }
    const missing = missingPermissions(channel, channel.guild.members.me);
    if (missing.length) {
      if (!warned) logger.warn(`Permissions manquantes dans le salon de logs : ${missing.join(', ')}`);
      warned = true;
      return null;
    }
    return channel;
  }

  return {
    async send({ title, description, color = 'white' }) {
      try {
        const channel = await resolveChannel();
        if (!channel) return false;
        const embed = new EmbedBuilder()
          .setColor(cs.color(color))
          .setTitle(title.slice(0, 256))
          .setTimestamp(new Date());
        if (description) embed.setDescription(description.slice(0, 4096));
        await channel.send({ embeds: [embed], allowedMentions: { parse: [] } });
        return true;
      } catch (err) {
        logger.warn('Échec de l\'envoi dans le salon de logs :', err);
        return false;
      }
    },
  };
}

module.exports = { createLogChannel };
