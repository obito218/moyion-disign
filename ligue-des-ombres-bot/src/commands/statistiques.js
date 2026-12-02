'use strict';

const { EmbedBuilder } = require('discord.js');
const { EVENT } = require('../database');
const { adminCommand, ephemeral } = require('./_shared');

const DAY = 86_400_000;
const PERIODS = { '7': '7 derniers jours', '30': '30 derniers jours', tout: 'depuis le lancement' };

const pct = (a, b) => (b > 0 ? `${((a / b) * 100).toLocaleString('fr-FR', { maximumFractionDigits: 1 })} %` : '—');
const n = (v) => v.toLocaleString('fr-FR');

function buildStatsEmbed(cs, stats, periodLabel) {
  const c = stats.counts;
  const attempts = c[EVENT.DM_SENT] + c[EVENT.DM_FAILED];
  const cfg = cs.get();
  const confirmed = Object.values(stats.bookingsByCoach).reduce((a, b) => a + b, 0);
  const byCoach = cfg.booking.team.map((m) => `${m.name} ${n(stats.bookingsByCoach[m.key] ?? 0)}`).join(' · ');
  const src = stats.bookClicksBySource;

  return new EmbedBuilder()
    .setColor(cs.color('green'))
    .setTitle("📊 Statistiques d'accueil")
    .setDescription(`Période : **${periodLabel}**`)
    .addFields(
      { name: 'Arrivées', value: `Nouveaux membres : **${n(c[EVENT.MEMBER_NEW])}**\nRetours d'anciens membres : ${n(c[EVENT.MEMBER_REJOIN])}`, inline: true },
      {
        name: 'Messages privés',
        value: `Envoyés : **${n(c[EVENT.DM_SENT])}**\nÉchoués : ${n(c[EVENT.DM_FAILED])} (${pct(c[EVENT.DM_FAILED], attempts)})\nMessages de secours publics : ${n(c[EVENT.PUBLIC_FALLBACK])}`,
        inline: true,
      },
      {
        name: 'Clics sur les boutons',
        value: [
          `Réserver mon appel : **${n(c[EVENT.CLICK_BOOK])}** (${n(stats.uniqueBookClickers)} membres différents)`,
          `  ↳ depuis le message privé ${n(src.dm ?? 0)} · le serveur ${n(src.pub ?? 0)} · les annonces ${n(src.ann ?? 0)}`,
          `Découvrir ${cfg.identity.brandName} : **${n(c[EVENT.CLICK_DISCOVER])}**`,
          `Voir les offres : ${n(c[EVENT.CLICK_OFFERS])}`,
          `Accéder à la communauté : **${n(c[EVENT.CLICK_COMMUNITY])}**`,
          `Afficher mon message d'accueil (secours) : ${n(c[EVENT.CLICK_SHOW_WELCOME])}`,
        ].join('\n'),
      },
      {
        name: 'Réservations confirmées',
        value: `Total : **${n(confirmed)}**\n${byCoach}\nSaisies par l'équipe avec \`/reservation-confirmee\`.`,
      },
      {
        name: 'Taux',
        value: [
          `Membres ayant cliqué sur Réserver ÷ messages privés envoyés : ${pct(stats.uniqueBookClickers, c[EVENT.DM_SENT])}`,
          `Réservations confirmées ÷ membres ayant cliqué sur Réserver : ${pct(confirmed, stats.uniqueBookClickers)}`,
        ].join('\n'),
      },
    )
    .setFooter({ text: `Un clic sur « Réserver » n'est pas un rendez-vous pris. Tests exclus (${n(stats.testEvents)} événements de test).` });
}

module.exports = {
  name: 'statistiques',
  PERIODS,
  buildStatsEmbed,
  build: () =>
    adminCommand('statistiques', "Afficher les statistiques de l'accueil et des boutons").addStringOption((o) =>
      o
        .setName('periode')
        .setDescription('Période à afficher')
        .addChoices({ name: '7 derniers jours', value: '7' }, { name: '30 derniers jours', value: '30' }, { name: 'Depuis le lancement', value: 'tout' }),
    ),

  async execute(interaction, ctx) {
    const period = interaction.options.getString('periode') ?? 'tout';
    const since = period === 'tout' ? 0 : Date.now() - Number(period) * DAY;
    const stats = ctx.db.stats.get({ since });
    await interaction.reply(ephemeral({ embeds: [buildStatsEmbed(ctx.cs, stats, PERIODS[period])] }));
  },
};
