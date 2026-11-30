// ============================================================================
//  auth.js — admin session (HMAC-signed cookie) + bearer token  👑🐺🔥
// ============================================================================
const crypto = require('crypto');
const cfg = require('./config');

const SESS_TTL = 864e5; // 24h
const te = new TextEncoder();

async function signMsg(key, msg) {
  const k = await crypto.subtle.importKey('raw', te.encode(key), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const sig = await crypto.subtle.sign('HMAC', k, te.encode(msg));
  return [...new Uint8Array(sig)].map((x) => x.toString(16).padStart(2, '0')).join('');
}
function safeEq(a, b) { a = String(a); b = String(b); let r = a.length === b.length; for (let i = 0; i < Math.max(a.length, b.length); i++) r = r && a.charCodeAt(i) === b.charCodeAt(i); return r; }

async function makeSess() {
  const msg = String(Date.now() + SESS_TTL);
  return msg + '.' + (await signMsg(cfg.ADMIN_PASS, msg));
}
async function checkSess(tok) {
  if (!tok) return false;
  const i = tok.lastIndexOf('.');
  if (i < 0) return false;
  const msg = tok.slice(0, i), exp = Number(msg);
  if (!exp || exp < Date.now()) return false;
  return safeEq(await signMsg(cfg.ADMIN_PASS, msg), tok.slice(i + 1));
}

function getCookie(req, name) {
  const c = req.headers.cookie || '';
  const m = c.match(new RegExp('(?:^|;\\s*)' + name + '=([^;]*)'));
  return m ? m[1] : '';
}

// Express middleware: requires valid session OR admin token
async function requireAuth(req, res, next) {
  const tok = getCookie(req, 'mfsess');
  if (tok && (await checkSess(tok))) return next();
  if (cfg.ADMIN_TOKEN) {
    const h = req.headers.authorization || '';
    if (h === 'Bearer ' + cfg.ADMIN_TOKEN) return next();
  }
  // Basic auth fallback
  const ah = req.headers.authorization || '';
  if (ah.startsWith('Basic ')) {
    try {
      const d = Buffer.from(ah.slice(6), 'base64').toString();
      const idx = d.indexOf(':');
      if (idx >= 0 && safeEq(d.slice(0, idx), cfg.ADMIN_USER) && safeEq(d.slice(idx + 1), cfg.ADMIN_PASS)) return next();
    } catch {}
  }
  res.status(401).json({ error: 'Unauthorized' });
}

const loginFails = [];
const loginRateLimit = () => {
  const now = Date.now();
  while (loginFails.length && now - loginFails[0] > 300000) loginFails.shift();
  return loginFails.length >= 8;
};
const recordFail = () => loginFails.push(Date.now());
const clearFails = () => loginFails.length = 0;

module.exports = { makeSess, checkSess, getCookie, requireAuth, safeEq, signMsg, loginRateLimit, recordFail, clearFails };
