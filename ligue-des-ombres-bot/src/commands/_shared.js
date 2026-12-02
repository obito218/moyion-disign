'use strict';

const {
  InteractionContextType,
  LabelBuilder,
  MessageFlags,
  PermissionFlagsBits,
  SlashCommandBuilder,
  TextInputBuilder,
  TextInputStyle,
} = require('discord.js');

/** Commande slash réservée aux administrateurs, utilisable uniquement sur le serveur. */
function adminCommand(name, description) {
  return new SlashCommandBuilder()
    .setName(name)
    .setDescription(description)
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator)
    .setContexts(InteractionContextType.Guild);
}

function modalId(name, ...args) {
  return ['ldo', '1', 'modal', name, ...args].join(':');
}

function parseModalId(id) {
  const [prefix, version, kind, name, ...args] = String(id).split(':');
  if (prefix !== 'ldo' || kind !== 'modal') return null;
  return { valid: version === '1', name, args };
}

function textField(id, labelText, { style = TextInputStyle.Short, value, required = true, max = 256, placeholder, description } = {}) {
  const input = new TextInputBuilder().setCustomId(id).setStyle(style).setRequired(required).setMaxLength(max);
  if (value) input.setValue(value);
  if (placeholder) input.setPlaceholder(placeholder);
  const label = new LabelBuilder().setLabel(labelText).setTextInputComponent(input);
  if (description) label.setDescription(description);
  return label;
}

const ephemeral = (payload) => ({ ...(typeof payload === 'string' ? { content: payload } : payload), flags: MessageFlags.Ephemeral });

const check = (ok) => (ok ? '✅' : '⚠️');

module.exports = { adminCommand, modalId, parseModalId, textField, ephemeral, check, TextInputStyle };
