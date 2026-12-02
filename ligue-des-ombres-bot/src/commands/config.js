'use strict';

const { EmbedBuilder } = require('discord.js');
const { validateConfig, text } = require('../config');
const { adminCommand, ephemeral, check } = require('./_shared');

const channelLine = (label, id) => `${check(Boolean(id))} ${label} : ${id ? `<#${id}>` : 'non configuré'}`;

module.exports = {
  name: 'config',
  build: () => adminCommand('config', 'Consulter la configuration du bot (sans les secrets)'),

  async execute(interaction, ctx) {
    const cfg = ctx.cs.get();
    const overrides = ctx.cs.overrides();
    const { warnings } = validateConfig(cfg);

    const team = cfg.booking.team
      .map((m) => `**${m.name}** · ID ${m.discordId ? `<@${m.discordId}> ✅` : '⚠️ manquant'} · lien ${m.bookingUrl ? `✅ ${m.bookingUrl}` : '⚠️ aucun'}`)
      .join('\n');

    const embed = new EmbedBuilder()
      .setColor(ctx.cs.color('white'))
      .setTitle('⚙️ Configuration du bot')
      .addFields(
        { name: 'Identité', value: `Serveur : **${cfg.identity.serverName}**\nMarque : **${cfg.identity.brandName}**` },
        {
          name: 'Réservation',
          value: `Mode : **${cfg.booking.mode}**${overrides['booking.mode'] ? ' (modifié par commande)' : ''}\n${check(Boolean(cfg.booking.generalUrl))} Lien général : ${cfg.booking.generalUrl || 'aucun'}\n${team}`.slice(0, 1024),
        },
        { name: 'Invitation', value: `${check(Boolean(cfg.links.inviteUrl))} ${cfg.links.inviteUrl || 'non configurée'}` },
        {
          name: 'Salons',
          value: [
            channelLine('Logs', cfg.channels.logs),
            channelLine('Bienvenue', cfg.channels.welcome),
            channelLine('Ressources', cfg.channels.resources),
            channelLine('Annonces', cfg.channels.announcements),
          ].join('\n'),
        },
        {
          name: 'Accueil',
          value: [
            `Message privé automatique : ${cfg.welcome.enabled ? 'activé' : 'désactivé'}`,
            `Renvoi si un membre revient : ${cfg.welcome.resendOnRejoin ? 'oui' : 'non'}`,
            `Délai entre deux messages : ${(cfg.welcome.delayBetweenDmMs / 1000).toLocaleString('fr-FR')} s`,
            `Texte : ${overrides['welcome.body'] || overrides['welcome.title'] ? 'modifié par /modifier-message' : 'config.json'} (${text(cfg.welcome.body).length} caractères)`,
            `Message de secours public : ${cfg.publicFallback.enabled ? `activé, supprimé après ${cfg.publicFallback.deleteAfterMinutes} min` : 'désactivé'}`,
          ].join('\n'),
        },
        { name: 'Offres', value: cfg.offers.items.map((o) => `${o.name} : ${o.price}`).join('\n') },
        { name: 'Couleurs', value: `Noir ${cfg.colors.black} · Blanc ${cfg.colors.white} · Vert ${cfg.colors.green}` },
        { name: 'Administrateurs', value: `Permission Administrateur${cfg.admins.roleIds.length ? ` + rôles ${cfg.admins.roleIds.map((r) => `<@&${r}>`).join(', ')}` : ''}` },
      );

    if (warnings.length) embed.addFields({ name: 'À compléter', value: warnings.map((w) => `⚠️ ${w}`).join('\n').slice(0, 1024) });
    embed.setFooter({ text: 'Le token et les secrets du fichier .env ne sont jamais affichés.' });

    await interaction.reply(ephemeral({ embeds: [embed], allowedMentions: { parse: [] } }));
  },
};
