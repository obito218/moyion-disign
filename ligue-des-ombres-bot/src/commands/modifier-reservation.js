'use strict';

const { BOOKING_MODES, isHttpsUrl } = require('../config');
const { adminCommand, ephemeral } = require('./_shared');

const MODE_LABELS = {
  choix: 'Choix : un bouton par membre de l’équipe',
  rotation: 'Rotation : attribution à tour de rôle',
  'lien-unique': 'Lien unique : un seul lien de réservation',
};

function describe(cfg) {
  const lines = [`Mode : **${cfg.booking.mode}**`, `Lien général : ${cfg.booking.generalUrl || '—'}`];
  for (const m of cfg.booking.team) lines.push(`${m.name} : ${m.bookingUrl || '—'}`);
  return lines.join('\n');
}

module.exports = {
  name: 'modifier-reservation',
  build: (cfg) =>
    adminCommand('modifier-reservation', 'Changer un lien de réservation ou le mode d’attribution des appels')
      .addStringOption((o) =>
        o
          .setName('cible')
          .setDescription('Quel lien modifier')
          .setRequired(true)
          .addChoices({ name: 'Lien général', value: 'general' }, ...cfg.booking.team.map((m) => ({ name: m.name, value: m.key }))),
      )
      .addStringOption((o) => o.setName('lien').setDescription('Nouveau lien de réservation (https://…)').setMaxLength(500))
      .addStringOption((o) =>
        o
          .setName('action')
          .setDescription('Sans lien : supprimer ou revenir à config.json')
          .addChoices({ name: 'Supprimer ce lien', value: 'supprimer' }, { name: 'Revenir à la valeur de config.json', value: 'reinitialiser' }),
      )
      .addStringOption((o) =>
        o
          .setName('mode')
          .setDescription('Mode d’attribution des rendez-vous')
          .addChoices(...BOOKING_MODES.map((m) => ({ name: MODE_LABELS[m], value: m }))),
      ),

  async execute(interaction, ctx) {
    const target = interaction.options.getString('cible', true);
    const link = interaction.options.getString('lien')?.trim();
    const action = interaction.options.getString('action');
    const mode = interaction.options.getString('mode');

    const key = target === 'general' ? 'booking.generalUrl' : `booking.teamUrl.${target}`;
    if (target !== 'general' && !ctx.cs.teamMember(target)) {
      await interaction.reply(ephemeral("⚠️ Ce membre n'existe plus dans config.json. Relance `npm run deploy` pour mettre à jour la commande."));
      return;
    }
    if (!link && !action && !mode) {
      await interaction.reply(ephemeral('⚠️ Indique un `lien`, une `action` ou un `mode`.'));
      return;
    }
    if (link && !isHttpsUrl(link)) {
      await interaction.reply(ephemeral('⚠️ Le lien doit être une adresse complète qui commence par `https://`.'));
      return;
    }

    const changes = [];
    if (link) {
      ctx.cs.setOverride(key, link, interaction.user.id);
      changes.push(`lien ${target} → ${link}`);
    } else if (action === 'supprimer') {
      ctx.cs.setOverride(key, '', interaction.user.id);
      changes.push(`lien ${target} supprimé`);
    } else if (action === 'reinitialiser') {
      ctx.cs.clearOverride(key);
      changes.push(`lien ${target} : retour à config.json`);
    }
    if (mode) {
      ctx.cs.setOverride('booking.mode', mode, interaction.user.id);
      changes.push(`mode → ${mode}`);
    }

    await ctx.logChannel?.send({ title: 'Réservation modifiée', description: `Par <@${interaction.user.id}> : ${changes.join(', ')}.` });
    await interaction.reply(ephemeral(`✅ ${changes.join(', ')}.\n\n**Configuration actuelle**\n${describe(ctx.cs.get())}`));
  },
};
