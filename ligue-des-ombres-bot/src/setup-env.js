'use strict';

// Assistant de configuration du fichier .env : npm run setup
// Le token est saisi sans être affiché, puis vérifié (format + appartenance à l'application).

const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const readline = require('node:readline');

const ROOT = path.join(__dirname, '..');
const ENV_PATH = path.join(ROOT, '.env');
const EXAMPLE_PATH = path.join(ROOT, '.env.example');
const SNOWFLAKE = /^\d{17,20}$/;
const TOKEN = /^[A-Za-z0-9_-]{20,30}\.[A-Za-z0-9_-]{4,8}\.[A-Za-z0-9_-]{25,}$/;

// Une seule interface pour toutes les questions ; « muted » masque la saisie du token.
const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true });
let muted = false;
rl._writeToOutput = (s) => {
  if (!muted) process.stdout.write(s);
};
const pendingLines = [];
const waiting = [];
rl.on('line', (line) => {
  const next = waiting.shift();
  if (next) next(line);
  else pendingLines.push(line);
});
rl.on('close', () => {
  if (waiting.length) {
    console.log('\nSaisie interrompue : rien n’a été enregistré.');
    process.exit(1);
  }
});

function ask(question, { hidden = false } = {}) {
  process.stdout.write(question);
  muted = hidden;
  return new Promise((resolve) => {
    const deliver = (line) => {
      muted = false;
      if (hidden) process.stdout.write('(saisi)\n');
      resolve(line.trim().replace(/^["'“”]+|["'“”]+$/g, ''));
    };
    if (pendingLines.length) deliver(pendingLines.shift());
    else waiting.push(deliver);
  });
}

function setLine(text, key, value) {
  const line = `${key}=${value}`;
  const re = new RegExp(`^${key}=.*$`, 'm');
  return re.test(text) ? text.replace(re, () => line) : `${text.trimEnd()}\n${line}\n`;
}

function tokenOwner(token) {
  try {
    return Buffer.from(token.split('.')[0], 'base64').toString('utf8');
  } catch {
    return '';
  }
}

async function main() {
  console.log('Configuration du bot LIGUE DES OMBRES (fichier .env)\n');

  let token;
  for (;;) {
    token = await ask('1/3  Colle le token du bot (il ne s’affiche pas), puis Entrée : ', { hidden: true });
    if (TOKEN.test(token)) break;
    console.log('   ❌ Ce n’est pas un token de bot valide. Developer Portal > Bot > Reset Token, puis recopie-le en entier.\n');
  }

  let clientId;
  for (;;) {
    clientId = await ask('2/3  Application ID (General Information) : ');
    if (!SNOWFLAKE.test(clientId)) {
      console.log('   ❌ Identifiant invalide : uniquement des chiffres (17 à 20).\n');
      continue;
    }
    if (tokenOwner(token) !== clientId) {
      console.log('   ⚠️ Ce token n’appartient pas à cette application. Vérifie que tu as copié le token et l’Application ID de la même application.\n');
      continue;
    }
    break;
  }

  let guildId;
  for (;;) {
    guildId = await ask('3/3  Identifiant du serveur LIGUE DES OMBRES : ');
    if (SNOWFLAKE.test(guildId) && guildId !== clientId) break;
    console.log('   ❌ Identifiant invalide. Clic droit sur l’icône du serveur > Copier l’identifiant du serveur (mode développeur activé).\n');
  }

  let text = fs.existsSync(ENV_PATH) ? fs.readFileSync(ENV_PATH, 'utf8') : fs.readFileSync(EXAMPLE_PATH, 'utf8');
  text = setLine(text, 'DISCORD_TOKEN', token);
  text = setLine(text, 'DISCORD_CLIENT_ID', clientId);
  text = setLine(text, 'DISCORD_GUILD_ID', guildId);
  if (!/^STATS_SECRET=\S+/m.test(text)) text = setLine(text, 'STATS_SECRET', crypto.randomBytes(32).toString('hex'));
  fs.writeFileSync(ENV_PATH, text, { mode: 0o600 });
  fs.chmodSync(ENV_PATH, 0o600);

  rl.close();
  console.log('\n✅ Fichier .env enregistré. Le token appartient bien à l’application ' + clientId + '.');
}

main().catch((err) => {
  rl.close();
  console.error(`❌ ${err.message}`);
  process.exit(1);
});
