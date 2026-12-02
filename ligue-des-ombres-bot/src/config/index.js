'use strict';

const fs = require('node:fs');
const path = require('node:path');

const DEFAULT_CONFIG_PATH = path.join(__dirname, 'config.json');
const BOOKING_MODES = ['choix', 'rotation', 'lien-unique'];
const SNOWFLAKE = /^\d{17,20}$/;
const HEX_COLOR = /^#[0-9a-fA-F]{6}$/;
const TEAM_KEY = /^[a-z0-9-]{1,20}$/;

// Limites imposées par Discord sur les embeds.
const LIMITS = { title: 256, description: 4096, fieldValue: 1024, footer: 2048, total: 6000 };

/** Une valeur texte peut être une chaîne ou un tableau de lignes (plus lisible dans le JSON). */
function text(value) {
  if (Array.isArray(value)) return value.join('\n');
  return value == null ? '' : String(value);
}

/** Remplace {server}, {brand}, {team}… par leur valeur. Les clés inconnues restent telles quelles. */
function render(value, vars = {}) {
  return text(value).replace(/\{([a-z_]+)\}/g, (match, key) =>
    Object.prototype.hasOwnProperty.call(vars, key) ? String(vars[key]) : match,
  );
}

function isHttpsUrl(value) {
  if (typeof value !== 'string' || value.trim() === '') return false;
  try {
    const url = new URL(value.trim());
    return url.protocol === 'https:' && Boolean(url.hostname);
  } catch {
    return false;
  }
}

function hexToInt(hex) {
  return parseInt(hex.slice(1), 16);
}

function loadConfigFile(filePath = DEFAULT_CONFIG_PATH) {
  let raw;
  try {
    raw = fs.readFileSync(filePath, 'utf8');
  } catch (err) {
    throw new Error(`Fichier de configuration introuvable : ${filePath} (${err.code})`);
  }
  try {
    return JSON.parse(raw);
  } catch (err) {
    throw new Error(`config.json n'est pas un JSON valide : ${err.message}. Vérifie les virgules et les guillemets.`);
  }
}

function baseVars(cfg) {
  return {
    server: cfg.identity.serverName,
    brand: cfg.identity.brandName,
    team: cfg.booking.team.map((m) => m.name.toUpperCase()).join(' · '),
  };
}

/** Vérifie la configuration. Les erreurs empêchent le démarrage, les avertissements non. */
function validateConfig(cfg) {
  const errors = [];
  const warnings = [];
  const need = (cond, msg) => { if (!cond) errors.push(msg); };

  need(cfg && typeof cfg === 'object', 'La configuration est vide.');
  if (errors.length) return { errors, warnings };

  need(cfg.identity?.serverName?.trim(), 'identity.serverName est vide.');
  need(cfg.identity?.brandName?.trim(), 'identity.brandName est vide.');

  for (const key of ['black', 'white', 'green']) {
    need(HEX_COLOR.test(cfg.colors?.[key] ?? ''), `colors.${key} doit être une couleur hexadécimale comme #1FD86B.`);
  }

  const booking = cfg.booking ?? {};
  need(BOOKING_MODES.includes(booking.mode), `booking.mode doit valoir : ${BOOKING_MODES.join(', ')}.`);
  need(Array.isArray(booking.team) && booking.team.length > 0, 'booking.team doit contenir au moins un membre.');
  if (Array.isArray(booking.team)) {
    need(booking.team.length <= 5, 'booking.team : 5 membres maximum (limite de boutons Discord).');
    const keys = new Set();
    booking.team.forEach((m, i) => {
      need(TEAM_KEY.test(m.key ?? ''), `booking.team[${i}].key doit être en minuscules sans espace (ex. "bruce").`);
      need(!keys.has(m.key), `booking.team : la clé "${m.key}" est en double.`);
      keys.add(m.key);
      need(m.name?.trim(), `booking.team[${i}].name est vide.`);
      if (m.discordId && !SNOWFLAKE.test(m.discordId)) errors.push(`booking.team[${i}].discordId n'est pas un identifiant Discord valide.`);
      if (m.bookingUrl && !isHttpsUrl(m.bookingUrl)) errors.push(`booking.team[${i}].bookingUrl doit commencer par https://.`);
      if (!m.discordId) warnings.push(`Identifiant Discord de ${m.name} non renseigné : son nom s'affichera sans mention cliquable.`);
    });
  }
  if (booking.generalUrl && !isHttpsUrl(booking.generalUrl)) errors.push('booking.generalUrl doit commencer par https://.');

  if (cfg.links?.inviteUrl && !isHttpsUrl(cfg.links.inviteUrl)) errors.push("links.inviteUrl doit commencer par https:// (ex. https://discord.gg/xxxx).");
  if (!cfg.links?.inviteUrl) warnings.push("Lien d'invitation non renseigné : le bouton Communauté ne pourra pas inviter un ancien membre.");

  for (const [name, id] of Object.entries(cfg.channels ?? {})) {
    if (id && !SNOWFLAKE.test(id)) errors.push(`channels.${name} n'est pas un identifiant de salon valide.`);
  }
  if (!cfg.channels?.logs) warnings.push('Salon de logs non renseigné : les événements ne seront visibles que dans la console.');
  if (cfg.publicFallback?.enabled && !cfg.channels?.welcome) {
    warnings.push("Salon de bienvenue non renseigné : rien ne sera publié pour les membres dont les messages privés sont fermés.");
  }
  for (const id of cfg.admins?.roleIds ?? []) {
    if (!SNOWFLAKE.test(id)) errors.push(`admins.roleIds contient un identifiant invalide : ${id}`);
  }

  const delay = cfg.welcome?.delayBetweenDmMs;
  need(Number.isInteger(delay) && delay >= 500 && delay <= 60000, 'welcome.delayBetweenDmMs doit être un entier entre 500 et 60000.');

  need(Array.isArray(cfg.offers?.items) && cfg.offers.items.length > 0 && cfg.offers.items.length <= 10, 'offers.items doit contenir entre 1 et 10 offres.');

  if (!errors.length) {
    const vars = baseVars(cfg);
    const title = render(cfg.welcome.title, vars);
    const body = render(cfg.welcome.body, vars);
    if (!title.trim() || title.length > LIMITS.title) errors.push(`welcome.title doit faire entre 1 et ${LIMITS.title} caractères.`);
    if (!body.trim() || body.length > LIMITS.description) errors.push(`welcome.body doit faire entre 1 et ${LIMITS.description} caractères.`);
    const hasLink = Boolean(booking.generalUrl) || booking.team.some((m) => m.bookingUrl);
    if (!hasLink) warnings.push('Aucun lien de réservation : le bouton Réserver affichera les contacts de l\'équipe.');
    if (booking.mode === 'lien-unique' && !booking.generalUrl) warnings.push('Mode "lien-unique" sans booking.generalUrl : les liens individuels seront utilisés à la place.');
  }

  return { errors, warnings };
}

/** Clés que les commandes administrateur peuvent modifier sans toucher au fichier. */
function isOverridableKey(key) {
  return ['welcome.title', 'welcome.body', 'booking.mode', 'booking.generalUrl'].includes(key) || /^booking\.teamUrl\.[a-z0-9-]{1,20}$/.test(key);
}

function applyOverrides(base, overrides) {
  const cfg = structuredClone(base);
  for (const [key, value] of Object.entries(overrides)) {
    if (key === 'welcome.title') cfg.welcome.title = value;
    else if (key === 'welcome.body') cfg.welcome.body = value;
    else if (key === 'booking.mode' && BOOKING_MODES.includes(value)) cfg.booking.mode = value;
    else if (key === 'booking.generalUrl') cfg.booking.generalUrl = value;
    else if (key.startsWith('booking.teamUrl.')) {
      const member = cfg.booking.team.find((m) => m.key === key.slice('booking.teamUrl.'.length));
      if (member) member.bookingUrl = value;
    }
  }
  return cfg;
}

/**
 * Service de configuration : config.json + surcharges enregistrées en base
 * par les commandes /modifier-message et /modifier-reservation.
 */
function createConfigService(baseConfig, settingsStore) {
  let cache = null;

  function get() {
    if (!cache) cache = applyOverrides(baseConfig, settingsStore ? settingsStore.all() : {});
    return cache;
  }

  return {
    get,
    base: () => baseConfig,
    overrides: () => (settingsStore ? settingsStore.all() : {}),
    vars(extra = {}) {
      return { ...baseVars(get()), ...extra };
    },
    color(name) {
      return hexToInt(get().colors[name]);
    },
    setOverride(key, value, updatedBy) {
      if (!isOverridableKey(key)) throw new Error(`Clé non modifiable : ${key}`);
      settingsStore.set(key, value, updatedBy);
      cache = null;
    },
    clearOverride(key) {
      settingsStore.delete(key);
      cache = null;
    },
    teamMember(key) {
      return get().booking.team.find((m) => m.key === key) ?? null;
    },
  };
}

module.exports = {
  BOOKING_MODES,
  LIMITS,
  DEFAULT_CONFIG_PATH,
  text,
  render,
  isHttpsUrl,
  hexToInt,
  loadConfigFile,
  validateConfig,
  applyOverrides,
  isOverridableKey,
  createConfigService,
};
