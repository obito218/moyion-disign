'use strict';

const { ActionRowBuilder, ButtonBuilder, ButtonStyle, EmbedBuilder } = require('discord.js');
const { render, text } = require('../config');
const { welcomeRow, bookButton, offersButton, linkButton, customId } = require('./components');
const { contactList } = require('./booking');

// Construction de tous les messages vus par les membres.
// Chaque fonction renvoie un objet prêt à passer à send() / reply().

function brandFooter(cs) {
  return { text: `${cs.get().identity.serverName}  ·  ${cs.get().identity.brandName}` };
}

function welcomeMessage(cs, { source = 'dm', iconURL = null } = {}) {
  const cfg = cs.get();
  const vars = cs.vars();
  const embed = new EmbedBuilder()
    .setColor(cs.color('green'))
    .setTitle(render(cfg.welcome.title, vars))
    .setDescription(render(cfg.welcome.body, vars))
    .setFooter({ text: render(cfg.welcome.footer, vars) });
  if (iconURL) embed.setThumbnail(iconURL);
  return { embeds: [embed], components: [welcomeRow(cs, source)] };
}

function chips(items) {
  return items.map((i) => `\`${i}\``).join('  ');
}

function discoverMessage(cs, { source = 'dm' } = {}) {
  const cfg = cs.get();
  const vars = cs.vars();
  const p = cfg.presentation;
  const embed = new EmbedBuilder()
    .setColor(cs.color('white'))
    .setTitle(render(p.title, vars))
    .setDescription(render(p.vision, vars))
    .addFields(
      ...p.sections.map((s) => ({ name: render(s.name, vars), value: chips(s.items).slice(0, 1024) })),
      { name: render(p.appNotice.name, vars), value: render(p.appNotice.text, vars).slice(0, 1024) },
    )
    .setFooter(brandFooter(cs));
  const row = new ActionRowBuilder().addComponents(bookButton(cs, source), offersButton(cs, source));
  return { embeds: [embed], components: [row] };
}

function offersMessage(cs, { source = 'dm', withButton = true } = {}) {
  const cfg = cs.get();
  const vars = cs.vars();
  const o = cfg.offers;
  const embed = new EmbedBuilder()
    .setColor(cs.color('green'))
    .setTitle(render(o.title, vars))
    .setDescription(render(o.intro, vars))
    .addFields(
      o.items.map((item) => ({
        name: `${item.name}  —  ${item.price}`,
        value: item.features.map((f) => `▸ ${render(f, vars)}`).join('\n').slice(0, 1024),
        inline: true,
      })),
    )
    .addFields({ name: '​', value: render(o.notice, vars).slice(0, 1024) })
    .setFooter(brandFooter(cs));
  const components = withButton ? [new ActionRowBuilder().addComponents(bookButton(cs, source))] : [];
  return { embeds: [embed], components };
}

/** Réponse au bouton « Réserver mon appel » à partir de la décision de resolveBooking(). */
function bookingMessage(cs, resolution) {
  const cfg = cs.get();
  const m = cfg.bookingMessages;
  const embed = new EmbedBuilder().setColor(cs.color('green')).setTitle(render(m.title, cs.vars())).setFooter(brandFooter(cs));
  const buttons = [];

  if (resolution.type === 'choice') {
    embed.setDescription(render(m.withLinks, cs.vars()));
    for (const member of resolution.members) buttons.push(linkButton(`Réserver avec ${member.name}`, member.bookingUrl, '📅'));
    if (resolution.generalUrl && buttons.length < 5) buttons.push(linkButton('Premier créneau disponible', resolution.generalUrl, '⚡'));
  } else if (resolution.type === 'rotation') {
    embed.setDescription(render(m.rotation, cs.vars({ coach: resolution.member.name })));
    buttons.push(linkButton(`Réserver avec ${resolution.member.name}`, resolution.member.bookingUrl, '📅'));
  } else if (resolution.type === 'general') {
    embed.setDescription(render(m.general, cs.vars()));
    buttons.push(linkButton('Choisir mon créneau', resolution.url, '📅'));
  } else {
    embed.setDescription(render(m.noLinks, cs.vars({ contacts: contactList(resolution.team) })));
  }

  const components = buttons.length ? [new ActionRowBuilder().addComponents(buttons.slice(0, 5))] : [];
  return { embeds: [embed], components };
}

function channelUrl(guildId, channelId) {
  return `https://discord.com/channels/${guildId}/${channelId}`;
}

function communityMessage(cs, { isMember, guildId }) {
  const cfg = cs.get();
  const c = cfg.community;
  const vars = cs.vars({ contacts: contactList(cfg.booking.team) });
  const embed = new EmbedBuilder().setColor(cs.color('black')).setFooter(brandFooter(cs));
  const buttons = [];

  if (isMember) {
    embed.setTitle(render(c.memberTitle, vars)).setDescription(render(c.memberText, vars));
    if (guildId && cfg.channels.welcome) buttons.push(linkButton(render(c.welcomeChannelLabel, vars), channelUrl(guildId, cfg.channels.welcome), '👋'));
    if (guildId && cfg.channels.resources) buttons.push(linkButton(render(c.resourcesChannelLabel, vars), channelUrl(guildId, cfg.channels.resources), '📚'));
  } else if (cfg.links.inviteUrl) {
    embed.setTitle(render(c.notMemberTitle, vars)).setDescription(render(c.notMemberText, vars));
    buttons.push(linkButton(render(c.inviteLabel, vars), cfg.links.inviteUrl, '🌑'));
  } else {
    embed.setTitle(render(c.notMemberTitle, vars)).setDescription(render(c.noInviteText, vars));
  }

  const components = buttons.length ? [new ActionRowBuilder().addComponents(buttons)] : [];
  return { embeds: [embed], components };
}

/** Message de secours publié dans le salon de bienvenue : aucune information commerciale. */
function publicFallbackMessage(cs, { memberId }) {
  const cfg = cs.get();
  const embed = new EmbedBuilder().setColor(cs.color('green')).setDescription(render(cfg.publicFallback.text, cs.vars()));
  const button = new ButtonBuilder()
    .setCustomId(customId('welcome', 'pub'))
    .setLabel(render(cfg.buttons.showWelcome, cs.vars()))
    .setEmoji('🌑')
    .setStyle(ButtonStyle.Secondary);
  return {
    content: `<@${memberId}>`,
    embeds: [embed],
    components: [new ActionRowBuilder().addComponents(button)],
    allowedMentions: { users: [memberId] },
  };
}

function expiredMessage(cs, { source }) {
  const embed = new EmbedBuilder()
    .setColor(cs.color('black'))
    .setDescription('Ce bouton a expiré. Voici les boutons à jour :');
  return { embeds: [embed], components: [welcomeRow(cs, source)] };
}

/** Taille totale d'un embed telle que Discord la compte (limite : 6000). */
function embedLength(embed) {
  const d = embed.data ?? embed;
  return (
    (d.title?.length ?? 0) +
    (d.description?.length ?? 0) +
    (d.footer?.text?.length ?? 0) +
    (d.author?.name?.length ?? 0) +
    (d.fields ?? []).reduce((n, f) => n + f.name.length + f.value.length, 0)
  );
}

module.exports = {
  welcomeMessage,
  discoverMessage,
  offersMessage,
  bookingMessage,
  communityMessage,
  publicFallbackMessage,
  expiredMessage,
  embedLength,
  channelUrl,
  text,
};
