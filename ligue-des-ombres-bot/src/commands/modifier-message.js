'use strict';

const { ModalBuilder } = require('discord.js');
const { LIMITS, render, text } = require('../config');
const { welcomeMessage, embedLength } = require('../services/messages');
const { adminCommand, modalId, textField, ephemeral, TextInputStyle } = require('./_shared');

module.exports = {
  name: 'modifier-message',
  build: () =>
    adminCommand('modifier-message', "Modifier le message d'accueil envoyé aux nouveaux membres").addStringOption((o) =>
      o
        .setName('action')
        .setDescription('Que veux-tu faire ?')
        .addChoices(
          { name: 'Modifier le texte', value: 'modifier' },
          { name: 'Voir le message actuel', value: 'voir' },
          { name: 'Revenir au texte de config.json', value: 'reinitialiser' },
        ),
    ),

  async execute(interaction, ctx) {
    const action = interaction.options.getString('action') ?? 'modifier';
    const cfg = ctx.cs.get();

    if (action === 'voir') {
      await interaction.reply(ephemeral(welcomeMessage(ctx.cs, { source: 'test' })));
      return;
    }

    if (action === 'reinitialiser') {
      ctx.cs.clearOverride('welcome.title');
      ctx.cs.clearOverride('welcome.body');
      await ctx.logChannel?.send({ title: "Message d'accueil réinitialisé", description: `Par <@${interaction.user.id}> (retour au texte de config.json).` });
      await interaction.reply(ephemeral("✅ Le message d'accueil reprend le texte de `config.json`."));
      return;
    }

    const body = text(cfg.welcome.body);
    if (body.length > 4000) {
      await interaction.reply(ephemeral('⚠️ Le texte actuel dépasse 4 000 caractères : modifie-le directement dans `src/config/config.json`.'));
      return;
    }

    const modal = new ModalBuilder()
      .setCustomId(modalId('modifier-message'))
      .setTitle("Message d'accueil")
      .addLabelComponents(
        textField('title', 'Titre', { value: text(cfg.welcome.title), max: LIMITS.title }),
        textField('body', 'Texte', { style: TextInputStyle.Paragraph, value: body, max: 4000, description: 'Variables possibles : {server} {brand} {team}. Mise en forme : **gras**.' }),
      );
    await interaction.showModal(modal);
  },

  async handleModal(interaction, ctx) {
    const title = interaction.fields.getTextInputValue('title').trim();
    const body = interaction.fields.getTextInputValue('body').trim();
    const vars = ctx.cs.vars();

    const renderedTitle = render(title, vars);
    const renderedBody = render(body, vars);
    if (!renderedTitle || renderedTitle.length > LIMITS.title) {
      await interaction.reply(ephemeral(`⚠️ Le titre doit faire entre 1 et ${LIMITS.title} caractères une fois les variables remplacées.`));
      return;
    }
    if (!renderedBody || renderedBody.length > LIMITS.description) {
      await interaction.reply(ephemeral(`⚠️ Le texte doit faire entre 1 et ${LIMITS.description} caractères une fois les variables remplacées.`));
      return;
    }

    const previous = { title: ctx.cs.overrides()['welcome.title'], body: ctx.cs.overrides()['welcome.body'] };
    ctx.cs.setOverride('welcome.title', title, interaction.user.id);
    ctx.cs.setOverride('welcome.body', body, interaction.user.id);
    const preview = welcomeMessage(ctx.cs, { source: 'test' });
    if (embedLength(preview.embeds[0]) > LIMITS.total) {
      // Retour à l'état précédent si le message complet dépasse la limite de Discord.
      for (const [key, value] of [['welcome.title', previous.title], ['welcome.body', previous.body]]) {
        if (value === undefined) ctx.cs.clearOverride(key);
        else ctx.cs.setOverride(key, value, interaction.user.id);
      }
      await interaction.reply(ephemeral(`⚠️ Le message complet dépasserait ${LIMITS.total} caractères. Raccourcis le texte.`));
      return;
    }

    await ctx.logChannel?.send({ title: "Message d'accueil modifié", description: `Par <@${interaction.user.id}>.` });
    await interaction.reply(ephemeral({ content: "✅ Message d'accueil enregistré. Aperçu (les boutons ne sont pas comptés) :", ...preview }));
  },
};
