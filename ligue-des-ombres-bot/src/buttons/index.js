'use strict';

const { MessageFlags } = require('discord.js');
const { EVENT } = require('../database');
const { parseCustomId } = require('../services/components');
const { resolveBooking } = require('../services/booking');
const {
  welcomeMessage,
  discoverMessage,
  offersMessage,
  bookingMessage,
  communityMessage,
  expiredMessage,
} = require('../services/messages');

// En message privé, la réponse reste dans la conversation (le membre retrouve ses liens).
// Sur le serveur, elle n'est visible que par la personne qui a cliqué.
function replyOptions(interaction, payload) {
  return interaction.inGuild() ? { ...payload, flags: MessageFlags.Ephemeral } : payload;
}

/** Rotation : un membre garde le même interlocuteur s'il clique plusieurs fois. */
function bookingFor(ctx, memberHash) {
  const cfg = ctx.cs.get();
  const assignedKey = cfg.booking.mode === 'rotation' ? ctx.db.meta.get(`assign:${memberHash}`) : null;
  if (assignedKey) {
    const member = cfg.booking.team.find((m) => m.key === assignedKey && m.bookingUrl);
    if (member) return { type: 'rotation', member, detail: `rotation:${member.key}` };
  }
  const resolution = resolveBooking(cfg, { nextRotation: (n) => ctx.db.meta.nextRotation(n) });
  if (resolution.type === 'rotation') ctx.db.meta.set(`assign:${memberHash}`, resolution.member.key);
  return resolution;
}

const handlers = {
  async book(interaction, ctx, { source, memberHash }) {
    const resolution = bookingFor(ctx, memberHash);
    const counted = ctx.db.events.recordClick(EVENT.CLICK_BOOK, { source, memberHash, detail: resolution.detail });
    await interaction.reply(replyOptions(interaction, bookingMessage(ctx.cs, resolution)));
    if (counted && source !== 'test') {
      const who = ctx.cs.get().logs.mentionMembers ? `<@${interaction.user.id}>` : 'Un membre';
      const target = resolution.type === 'rotation' ? ` (attribué à ${resolution.member.name})` : resolution.type === 'contacts' ? ' (aucun lien configuré : contacts affichés)' : '';
      await ctx.logChannel?.send({ title: '🟢 Clic sur « Réserver mon appel »', description: `${who} a ouvert la réservation${target}. Un clic n'est pas un rendez-vous confirmé.`, color: 'green' });
    }
  },

  async discover(interaction, ctx, { source, memberHash }) {
    ctx.db.events.recordClick(EVENT.CLICK_DISCOVER, { source, memberHash });
    await interaction.reply(replyOptions(interaction, discoverMessage(ctx.cs, { source })));
  },

  async offers(interaction, ctx, { source, memberHash }) {
    ctx.db.events.recordClick(EVENT.CLICK_OFFERS, { source, memberHash });
    await interaction.reply(replyOptions(interaction, offersMessage(ctx.cs, { source })));
  },

  async community(interaction, ctx, { source, memberHash }) {
    ctx.db.events.recordClick(EVENT.CLICK_COMMUNITY, { source, memberHash });
    await interaction.deferReply(interaction.inGuild() ? { flags: MessageFlags.Ephemeral } : {});
    const guildId = ctx.guildId ?? interaction.guildId ?? null;
    let isMember = interaction.inGuild();
    if (!isMember && guildId) {
      const guild = ctx.client.guilds.cache.get(guildId) ?? (await ctx.client.guilds.fetch(guildId).catch(() => null));
      isMember = Boolean(guild && (await guild.members.fetch(interaction.user.id).catch(() => null)));
    }
    await interaction.editReply(communityMessage(ctx.cs, { isMember, guildId }));
  },

  async welcome(interaction, ctx, { source, memberHash }) {
    ctx.db.events.recordClick(EVENT.CLICK_SHOW_WELCOME, { source, memberHash });
    const iconURL = interaction.guild?.iconURL?.({ size: 256 }) ?? null;
    await interaction.reply(replyOptions(interaction, welcomeMessage(ctx.cs, { source: 'pub', iconURL })));
  },
};

/** Renvoie true si le bouton appartient au bot (et a été traité). */
async function handleButton(interaction, ctx) {
  const parsed = parseCustomId(interaction.customId);
  if (!parsed.ours) return false;
  if (!parsed.valid) {
    await interaction.reply(replyOptions(interaction, expiredMessage(ctx.cs, { source: interaction.inGuild() ? 'pub' : 'dm' })));
    return true;
  }
  const memberHash = ctx.db.hashMember(interaction.user.id);
  await handlers[parsed.action](interaction, ctx, { source: parsed.source, memberHash });
  return true;
}

module.exports = { handleButton, replyOptions };
