'use strict';

// Forme d'un token de bot Discord : trois segments base64 séparés par des points.
const TOKEN_PATTERN = /[A-Za-z\d_-]{23,28}\.[A-Za-z\d_-]{6,7}\.[A-Za-z\d_-]{27,}/g;

function redact(value) {
  let out = typeof value === 'string' ? value : value instanceof Error ? `${value.name}: ${value.message}` : safeJson(value);
  const token = process.env.DISCORD_TOKEN;
  if (token && token.length > 10) out = out.split(token).join('[TOKEN MASQUÉ]');
  return out.replace(TOKEN_PATTERN, '[TOKEN MASQUÉ]');
}

function safeJson(value) {
  try {
    return JSON.stringify(value);
  } catch {
    return String(value);
  }
}

function createLogger({ level = process.env.LOG_LEVEL || 'info', sink = console } = {}) {
  const order = { debug: 10, info: 20, warn: 30, error: 40 };
  const min = order[level] ?? order.info;

  const write = (lvl, args) => {
    if (order[lvl] < min) return;
    const line = `${new Date().toISOString()} [${lvl.toUpperCase()}] ${args.map(redact).join(' ')}`;
    (lvl === 'error' ? sink.error : lvl === 'warn' ? sink.warn : sink.log).call(sink, line);
  };

  return {
    debug: (...a) => write('debug', a),
    info: (...a) => write('info', a),
    warn: (...a) => write('warn', a),
    error: (...a) => write('error', a),
  };
}

module.exports = { createLogger, redact };
