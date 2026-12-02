'use strict';

const { offersMessage } = require('../services/messages');
const { missingPermissions } = require('../services/permissions');
const { adminCommand, ephemeral } = require('./_shared');

module.exports = {
  name: 'offres',
  build: () =>
    adminCommand('offres', 'Afficher les offres configurées').addBooleanOption((o) =>
      o.setName('publier').setDescription('Publier les offres dans ce salon (sinon aperçu visible par toi seul)'),
    ),

  async execute(interaction, ctx) {
    if (!interaction.options.getBoolean('publier')) {
      await interaction.reply(ephemeral(offersMessage(ctx.cs, { source: 'test' })));
      return;
    }
    const channel = interaction.channel;
    const missing = channel?.guild ? missingPermissions(channel, channel.guild.members.me) : ['Salon introuvable'];
    if (missing.length) {
      await interaction.reply(ephemeral(`⚠️ Je ne peux pas publier ici. Permissions manquantes : ${missing.join(', ')}.`));
      return;
    }
    await channel.send({ ...offersMessage(ctx.cs, { source: 'ann' }), allowedMentions: { parse: [] } });
    await ctx.logChannel?.send({ title: 'Offres publiées', description: `Par <@${interaction.user.id}> dans <#${channel.id}>.` });
    await interaction.reply(ephemeral('✅ Offres publiées dans ce salon.'));
  },
};
