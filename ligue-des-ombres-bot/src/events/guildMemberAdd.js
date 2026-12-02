'use strict';

async function onGuildMemberAdd(member, ctx) {
  try {
    await ctx.welcome.handleMemberAdd(member);
  } catch (err) {
    ctx.logger.error("Erreur lors de l'accueil d'un nouveau membre :", err);
  }
}

module.exports = { onGuildMemberAdd };
