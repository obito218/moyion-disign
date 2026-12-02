'use strict';

const { EVENT } = require('../database');
const { adminCommand, ephemeral } = require('./_shared');

// Un clic sur « Réserver » ne prouve pas qu'un rendez-vous a été pris :
// l'équipe saisit ici chaque appel réellement réservé, pour des statistiques exactes.
module.exports = {
  name: 'reservation-confirmee',
  build: (cfg) =>
    adminCommand('reservation-confirmee', 'Enregistrer un appel réellement réservé (pour les statistiques)')
      .addStringOption((o) =>
        o
          .setName('membre_equipe')
          .setDescription("Avec qui l'appel a été réservé")
          .setRequired(true)
          .addChoices(...cfg.booking.team.map((m) => ({ name: m.name, value: m.key }))),
      )
      .addBooleanOption((o) => o.setName('annuler').setDescription('Retirer la dernière réservation saisie pour ce membre (erreur de saisie)')),

  async execute(interaction, ctx) {
    const key = interaction.options.getString('membre_equipe', true);
    const member = ctx.cs.teamMember(key);
    if (!member) {
      await interaction.reply(ephemeral("⚠️ Ce membre n'existe plus dans config.json. Relance `npm run deploy`."));
      return;
    }
    if (interaction.options.getBoolean('annuler')) {
      const removed = ctx.db.events.removeLastBooking(key);
      await interaction.reply(ephemeral(removed ? `✅ Dernière réservation de ${member.name} retirée.` : `Aucune réservation enregistrée pour ${member.name}.`));
      return;
    }
    ctx.db.events.record(EVENT.BOOKING_CONFIRMED, { source: 'admin', detail: key });
    const total = ctx.db.stats.get().bookingsByCoach[key] ?? 0;
    await interaction.reply(ephemeral(`✅ Réservation enregistrée pour ${member.name} (${total} au total).`));
  },
};
