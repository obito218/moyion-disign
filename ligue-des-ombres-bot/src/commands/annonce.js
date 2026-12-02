'use strict';

const { ActionRowBuilder, ChannelType, EmbedBuilder, ModalBuilder } = require('discord.js');
const { bookButton } = require('../services/components');
const { missingPermissions } = require('../services/permissions');
const { adminCommand, modalId, textField, ephemeral, TextInputStyle } = require('./_shared');

async function resolveTarget(interaction, ctx, channelId) {
  const id = channelId || ctx.cs.get().channels.announcements;
  if (!id) return { error: '⚠️ Choisis un salon, ou renseigne `channels.announcements` dans config.json.' };
  const channel = interaction.guild?.channels.cache.get(id) ?? (await interaction.guild?.channels.fetch(id).catch(() => null));
  if (!channel || channel.guildId !== interaction.guildId || !channel.isTextBased()) return { error: '⚠️ Salon introuvable ou non textuel.' };
  const missing = missingPermissions(channel, interaction.guild.members.me);
  if (missing.length) return { error: `⚠️ Permissions manquantes dans <#${channel.id}> : ${missing.join(', ')}.` };
  return { channel };
}

module.exports = {
  name: 'annonce',
  build: () =>
    adminCommand('annonce', 'Envoyer une annonce mise en forme dans un salon')
      .addChannelOption((o) =>
        o
          .setName('salon')
          .setDescription('Salon de destination (par défaut : salon des annonces de config.json)')
          .addChannelTypes(ChannelType.GuildText, ChannelType.GuildAnnouncement),
      )
      .addBooleanOption((o) => o.setName('bouton_reservation').setDescription('Ajouter le bouton « Réserver mon appel » sous l’annonce')),

  async execute(interaction, ctx) {
    const { channel, error } = await resolveTarget(interaction, ctx, interaction.options.getChannel('salon')?.id);
    if (error) {
      await interaction.reply(ephemeral(error));
      return;
    }
    const withButton = interaction.options.getBoolean('bouton_reservation') ? '1' : '0';
    const modal = new ModalBuilder()
      .setCustomId(modalId('annonce', channel.id, withButton))
      .setTitle(`Annonce dans #${channel.name}`.slice(0, 45))
      .addLabelComponents(
        textField('title', 'Titre (facultatif)', { required: false, max: 256 }),
        textField('message', 'Message', { style: TextInputStyle.Paragraph, max: 4000 }),
      );
    await interaction.showModal(modal);
  },

  async handleModal(interaction, ctx, [channelId, withButton]) {
    const { channel, error } = await resolveTarget(interaction, ctx, channelId);
    if (error) {
      await interaction.reply(ephemeral(error));
      return;
    }
    const title = interaction.fields.getTextInputValue('title')?.trim();
    const message = interaction.fields.getTextInputValue('message').trim();
    const cfg = ctx.cs.get();

    const embed = new EmbedBuilder()
      .setColor(ctx.cs.color('green'))
      .setAuthor({ name: cfg.identity.serverName, iconURL: interaction.guild.iconURL({ size: 128 }) ?? undefined })
      .setDescription(message)
      .setFooter({ text: cfg.identity.brandName })
      .setTimestamp(new Date());
    if (title) embed.setTitle(title);

    const components = withButton === '1' ? [new ActionRowBuilder().addComponents(bookButton(ctx.cs, 'ann'))] : [];
    const sent = await channel.send({ embeds: [embed], components, allowedMentions: { parse: [] } });
    await ctx.logChannel?.send({ title: 'Annonce publiée', description: `Par <@${interaction.user.id}> dans <#${channel.id}> : ${sent.url}` });
    await interaction.reply(ephemeral(`✅ Annonce publiée : ${sent.url}`));
  },
};
