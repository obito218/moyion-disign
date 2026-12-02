'use strict';

const { MessageFlags } = require('discord.js');
const { byName } = require('../commands');
const { parseModalId, ephemeral } = require('../commands/_shared');
const { handleButton } = require('../buttons');
const { isAdmin } = require('../services/permissions');

// Interaction expirée (plus de 3 s) ou déjà traitée : rien à faire de plus.
const IGNORABLE = new Set([10062, 40060]);

async function handleInteraction(interaction, ctx) {
  try {
    if (interaction.isButton()) {
      await handleButton(interaction, ctx);
      return;
    }

    if (interaction.isChatInputCommand()) {
      const command = byName.get(interaction.commandName);
      if (!command) {
        await interaction.reply(ephemeral('Commande inconnue. Relance `npm run deploy`.'));
        return;
      }
      if (!isAdmin(interaction, ctx.cs.get())) {
        ctx.logger.warn(`Commande /${interaction.commandName} refusée à un non-administrateur.`);
        await interaction.reply(ephemeral('⛔ Cette commande est réservée aux administrateurs.'));
        return;
      }
      await command.execute(interaction, ctx);
      return;
    }

    if (interaction.isModalSubmit()) {
      const parsed = parseModalId(interaction.customId);
      if (!parsed) return;
      const command = byName.get(parsed.name);
      if (!parsed.valid || !command?.handleModal) {
        await interaction.reply(ephemeral('Ce formulaire a expiré. Relance la commande.'));
        return;
      }
      if (!isAdmin(interaction, ctx.cs.get())) {
        await interaction.reply(ephemeral('⛔ Réservé aux administrateurs.'));
        return;
      }
      await command.handleModal(interaction, ctx, parsed.args);
    }
  } catch (err) {
    if (IGNORABLE.has(err?.code)) {
      ctx.logger.warn(`Interaction expirée ou déjà traitée (code ${err.code}).`);
      return;
    }
    ctx.logger.error('Erreur pendant une interaction :', err);
    const payload = { content: '⚠️ Une erreur est survenue. Réessaie dans un instant.', flags: MessageFlags.Ephemeral };
    try {
      if (interaction.deferred || interaction.replied) await interaction.followUp(payload);
      else await interaction.reply(payload);
    } catch {
      // L'interaction n'est plus utilisable : l'erreur est déjà dans les logs.
    }
  }
}

module.exports = { handleInteraction };
