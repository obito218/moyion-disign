'use strict';

const { ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');
const { render } = require('../config');

// Format des identifiants de boutons : ldo:<version>:<action>:<source>
// Changer CUSTOM_ID_VERSION rend les anciens boutons « expirés » proprement.
const PREFIX = 'ldo';
const CUSTOM_ID_VERSION = '1';
const ACTIONS = ['book', 'discover', 'community', 'offers', 'welcome'];
// dm = message privé d'accueil, pub = message de secours ou réponse visible par le seul membre,
// ann = annonce, test = /test-bienvenue (exclu des statistiques)
const SOURCES = ['dm', 'pub', 'ann', 'test'];

function customId(action, source = 'dm') {
  return `${PREFIX}:${CUSTOM_ID_VERSION}:${action}:${source}`;
}

function parseCustomId(id) {
  const [prefix, version, action, source] = String(id).split(':');
  if (prefix !== PREFIX) return { ours: false };
  const valid = version === CUSTOM_ID_VERSION && ACTIONS.includes(action) && SOURCES.includes(source);
  return { ours: true, valid, action, source };
}

function label(cs, key) {
  return render(cs.get().buttons[key], cs.vars());
}

function bookButton(cs, source) {
  return new ButtonBuilder().setCustomId(customId('book', source)).setLabel(label(cs, 'book')).setEmoji('🟢').setStyle(ButtonStyle.Success);
}

function offersButton(cs, source) {
  return new ButtonBuilder().setCustomId(customId('offers', source)).setLabel(label(cs, 'offers')).setEmoji('💼').setStyle(ButtonStyle.Secondary);
}

/** Les trois boutons du message d'accueil. */
function welcomeRow(cs, source = 'dm') {
  return new ActionRowBuilder().addComponents(
    bookButton(cs, source),
    new ButtonBuilder().setCustomId(customId('discover', source)).setLabel(label(cs, 'discover')).setEmoji('⚫').setStyle(ButtonStyle.Secondary),
    new ButtonBuilder().setCustomId(customId('community', source)).setLabel(label(cs, 'community')).setEmoji('⚫').setStyle(ButtonStyle.Secondary),
  );
}

function linkButton(text, url, emoji) {
  const b = new ButtonBuilder().setStyle(ButtonStyle.Link).setLabel(text.slice(0, 80)).setURL(url);
  if (emoji) b.setEmoji(emoji);
  return b;
}

module.exports = {
  CUSTOM_ID_VERSION,
  ACTIONS,
  SOURCES,
  customId,
  parseCustomId,
  bookButton,
  offersButton,
  welcomeRow,
  linkButton,
};
