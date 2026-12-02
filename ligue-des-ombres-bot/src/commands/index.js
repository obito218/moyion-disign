'use strict';

const commands = [
  require('./config'),
  require('./test-bienvenue'),
  require('./modifier-message'),
  require('./modifier-reservation'),
  require('./statistiques'),
  require('./offres'),
  require('./annonce'),
  require('./reservation-confirmee'),
];

const byName = new Map(commands.map((c) => [c.name, c]));

/** Définitions JSON envoyées à Discord par `npm run deploy`. */
function commandPayloads(cfg) {
  return commands.map((c) => c.build(cfg).toJSON());
}

module.exports = { commands, byName, commandPayloads };
