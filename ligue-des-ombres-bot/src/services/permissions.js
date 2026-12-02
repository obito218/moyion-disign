'use strict';

const { PermissionFlagsBits } = require('discord.js');

const PERMISSION_NAMES = {
  ViewChannel: 'Voir le salon',
  SendMessages: 'Envoyer des messages',
  EmbedLinks: 'Intégrer des liens',
  ReadMessageHistory: "Voir l'historique des messages",
};

/** Administrateur Discord, ou rôle listé dans config.admins.roleIds. */
function isAdmin(interaction, cfg) {
  if (!interaction.inGuild()) return false;
  if (interaction.memberPermissions?.has(PermissionFlagsBits.Administrator)) return true;
  const roleIds = cfg.admins?.roleIds ?? [];
  if (!roleIds.length) return false;
  const roles = interaction.member?.roles;
  if (Array.isArray(roles)) return roles.some((id) => roleIds.includes(id));
  return roleIds.some((id) => roles?.cache?.has(id));
}

/** Liste (en français) des permissions qui manquent au bot dans un salon. */
function missingPermissions(channel, me, names = ['ViewChannel', 'SendMessages', 'EmbedLinks']) {
  const perms = channel.permissionsFor(me);
  if (!perms) return names.map((n) => PERMISSION_NAMES[n] ?? n);
  return names.filter((n) => !perms.has(PermissionFlagsBits[n])).map((n) => PERMISSION_NAMES[n] ?? n);
}

module.exports = { isAdmin, missingPermissions, PERMISSION_NAMES };
