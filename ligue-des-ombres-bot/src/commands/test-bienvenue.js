'use strict';

const { welcomeMessage } = require('../services/messages');
const { adminCommand, ephemeral } = require('./_shared');

module.exports = {
  name: 'test-bienvenue',
  build: () =>
    adminCommand('test-bienvenue', "Tester le message d'accueil (non compté dans les statistiques)").addStringOption((o) =>
      o
        .setName('mode')
        .setDescription('Où afficher le test')
        .addChoices({ name: 'En message privé (comme un nouveau membre)', value: 'dm' }, { name: 'Ici, visible par moi seul', value: 'ici' }),
    ),

  async execute(interaction, ctx) {
    const mode = interaction.options.getString('mode') ?? 'dm';
    if (mode === 'ici') {
      await interaction.reply(ephemeral(welcomeMessage(ctx.cs, { source: 'test', iconURL: interaction.guild?.iconURL?.({ size: 256 }) ?? null })));
      return;
    }
    const result = await ctx.welcome.sendTest(interaction.user, interaction.guild);
    if (result.ok) {
      await interaction.reply(ephemeral("✅ Message d'accueil envoyé en privé. Les clics sur ses boutons ne sont pas comptés dans les statistiques."));
    } else if (result.closed) {
      await interaction.reply(
        ephemeral("⚠️ Impossible de t'envoyer un message privé : tes messages privés sont fermés pour ce serveur (Paramètres de confidentialité du serveur). Tu peux utiliser le mode « Ici »."),
      );
    } else {
      await interaction.reply(ephemeral(`⚠️ Échec de l'envoi (code ${result.code ?? 'inconnu'}). Consulte la console du bot.`));
    }
  },
};
