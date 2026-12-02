'use strict';

const { isHttpsUrl } = require('../config');

/**
 * Décide quoi proposer quand un membre clique sur « Réserver mon appel ».
 * Ne renvoie jamais d'autre lien que ceux présents dans la configuration.
 *
 * Modes :
 * - choix       : un bouton par membre de l'équipe qui a un lien (+ le lien général s'il existe)
 * - rotation    : un seul bouton, attribué à tour de rôle à chaque membre qui a un lien
 * - lien-unique : un seul bouton vers booking.generalUrl
 */
function resolveBooking(cfg, { nextRotation }) {
  const { mode, generalUrl, team } = cfg.booking;
  const general = isHttpsUrl(generalUrl) ? generalUrl.trim() : null;
  const linked = team.filter((m) => isHttpsUrl(m.bookingUrl));

  if (mode === 'lien-unique' && general) return { type: 'general', url: general, detail: 'general' };

  if (mode === 'rotation' && linked.length) {
    const member = linked[nextRotation(linked.length)];
    return { type: 'rotation', member, detail: `rotation:${member.key}` };
  }

  if (linked.length) return { type: 'choice', members: linked, generalUrl: general, detail: 'choice' };
  if (general) return { type: 'general', url: general, detail: 'general' };
  return { type: 'contacts', team, detail: 'contacts' };
}

/** Liste des contacts : mention Discord si l'identifiant est connu, sinon le nom en gras. */
function contactList(team) {
  return team.map((m) => (m.discordId ? `<@${m.discordId}> (${m.name})` : `**${m.name}**`)).join(' · ');
}

module.exports = { resolveBooking, contactList };
