// ============================================================================
//  api.js — Express admin + sub API  👑🐺🔥
// ============================================================================
const express = require('express');
const router = express.Router();
const crypto = require('crypto');
const cfg = require('./config');
const { Users, Nodes, Usage, Sessions, Referrals, Notif, Activity, Settings } = require('./db');
const { requireAuth, makeSess, safeEq, loginRateLimit, recordFail, clearFails } = require('./auth');
const { makeLinks, fmtBytes, PROTOS, PKEY, P_VL, P_VM, P_TR, P_SS, TLS_PORTS, HOST_RE, SUB_HDR } = require('./proxy');

const j = (o, st = 200) => res_json(o, st);
function res_json(o, st = 200) {
  return (res) => res.status(st).json(o);
}

// ---- login ----
router.post('/login', async (req, res) => {
  if (loginRateLimit()) return res.status(429).json({ error: 'تلاش‌های ناموفق زیاد است؛ ۵ دقیقه دیگر امتحان کنید' });
  const b = req.body || {};
  const okUser = safeEq(String(b.user || b.u || ''), cfg.ADMIN_USER);
  const okPass = safeEq(String(b.pass || b.p || ''), cfg.ADMIN_PASS);
  if (!(okUser && okPass)) { recordFail(); return res.status(401).json({ error: 'نام کاربری یا رمز اشتباه است' }); }
  clearFails();
  const tok = await makeSess();
  res.setHeader('Set-Cookie', `mfsess=${tok}; Path=/; Max-Age=86400; HttpOnly; Secure; SameSite=Lax`);
  res.json({ ok: true });
});

router.post('/logout', (req, res) => {
  res.setHeader('Set-Cookie', 'mfsess=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax');
  res.json({ ok: true });
});

// All routes below require auth
router.use(requireAuth);

// ---- users CRUD ----
router.get('/users', async (req, res) => {
  const us = await Users.list();
  res.json(us);
});

router.post('/users', async (req, res) => {
  const b = req.body || {};
  const u = await Users.create({ name: b.name, days: b.days, quotaGB: b.quota, tg_id: b.tg_id, referrer: b.referrer });
  await Activity.add('کاربر جدید ساخته شد', b.name || u.name);
  res.json(u);
});

router.patch('/users/:id', async (req, res) => {
  const u = await Users.update(req.params.id, req.body || {});
  if (!u) return res.status(404).json({ error: 'not found' });
  await Activity.add('کاربر ویرایش شد', u.name);
  res.json(u);
});

router.delete('/users/:id', async (req, res) => {
  await Users.remove(req.params.id);
  await Activity.add('کاربر حذف شد', req.params.id);
  res.json({ ok: true });
});

// ---- links ----
router.get('/links/:id', async (req, res) => {
  const u = await Users.get(req.params.id);
  if (!u) return res.status(404).json({ error: 'not found' });
  const host = req.hostname || cfg.PUBLIC_URL.replace(/^https?:\/\//, '') || 'localhost';
  res.json(makeLinks(req.params.id, u, host, await Nodes.list()));
});

// ---- nodes ----
router.get('/ext', async (req, res) => res.json(await Nodes.list()));

router.post('/ext', async (req, res) => {
  const b = req.body || {};
  const tag = String(b.tag || '').toLowerCase().replace(/[^a-z0-9_-]/g, '').slice(0, 32) || 'w' + Math.random().toString(36).slice(2, 6);
  const port = Number(b.port) || 443, address = String(b.address || '').trim(), proxyip = String(b.proxyip || '').trim();
  if (!TLS_PORTS.includes(port)) return res.status(400).json({ error: 'port must be one of ' + TLS_PORTS.join(',') });
  if ((address && !HOST_RE.test(address)) || (proxyip && !HOST_RE.test(proxyip))) return res.status(400).json({ error: 'bad address' });
  await Nodes.upsert({ tag, address, port, proxyip });
  await Activity.add('نود اضافه/ویرایش شد', tag);
  res.json(await Nodes.list());
});

router.delete('/ext/:tag', async (req, res) => {
  await Nodes.remove(req.params.tag);
  await Activity.add('نود حذف شد', req.params.tag);
  res.json(await Nodes.list());
});

// ---- stats ----
router.get('/stats', async (req, res) => {
  const rows = await Usage.totals30d();
  const days = {};
  for (const row of rows) {
    const day = typeof row.day === 'string' ? row.day : new Date(row.day).toISOString().slice(0, 10);
    if (!days[day]) days[day] = {};
    days[day][row.uid] = { up: Number(row.up), dn: Number(row.dn) };
  }
  res.json({ days });
});

router.delete('/stats', async (req, res) => {
  await Usage.reset();
  await Activity.add('آمار مصرف ریست شد');
  res.json({ ok: true });
});

// ---- sessions (live connections / multi-device) ----
router.get('/sessions/:id', async (req, res) => {
  res.json(await Sessions.listByUser(req.params.id));
});

router.get('/sessions', async (req, res) => {
  // all live sessions across users
  const us = await Users.list();
  const out = [];
  for (const u of us) {
    const live = await Sessions.listByUser(u.id);
    out.push({ user: u.name, id: u.id, sessions: live });
  }
  res.json(out);
});

// ---- referrals ----
router.get('/referrals/:id', async (req, res) => {
  const count = await Referrals.stats(req.params.id);
  res.json({ count });
});

// ---- activity log ----
router.get('/activity', async (req, res) => {
  res.json(await Activity.recent(50));
});

// ---- backup / restore ----
router.get('/backup', async (req, res) => {
  const users = await Users.list();
  const ext = await Nodes.list();
  const data = { app: 'WolfEmpire', ver: 2, at: Date.now(), users, ext };
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Content-Disposition', `attachment; filename="wolf-empire-backup-${new Date().toISOString().slice(0, 10)}.json"`);
  res.setHeader('Cache-Control', 'no-store');
  res.send(JSON.stringify(data, null, 2));
});

router.post('/restore', async (req, res) => {
  const b = req.body || {};
  if (!b || (b.app !== 'WolfEmpire' && b.app !== 'PhantomVault' && b.app !== 'MF-Panel') || !Array.isArray(b.users)) return res.status(400).json({ error: 'فایل بکاپ معتبر نیست' });
  let n = 0;
  for (const u of b.users.slice(0, 1000)) {
    if (!u || typeof u !== 'object') continue;
    const id = /^([0-9a-f-]{36})$/i.test(String(u.id || '')) ? String(u.id).toLowerCase() : crypto.randomUUID();
    const existing = await Users.get(id);
    if (existing) {
      await Users.update(id, { on: u.on !== false, days: u.exp ? Math.ceil((Number(u.exp) - Date.now()) / 864e5) : 0, quota: (Number(u.q) || 0) / 1073741824 });
    } else {
      await Users.create({ name: u.name, days: u.exp ? Math.max(0, Math.ceil((Number(u.exp) - Date.now()) / 864e5)) : 0, quotaGB: (Number(u.q) || 0) / 1073741824 });
    }
    n++;
  }
  if (Array.isArray(b.ext)) {
    for (const e of b.ext.filter((x) => x && typeof x.tag === 'string').slice(0, 100)) {
      await Nodes.upsert({ tag: String(e.tag).toLowerCase().replace(/[^a-z0-9_-]/g, '').slice(0, 32) || 'w', address: String(e.address || ''), port: Number(e.port) || 443, proxyip: String(e.proxyip || '') });
    }
  }
  await Activity.add('بازیابی بکاپ انجام شد', n + ' کاربر');
  res.json({ ok: true, users: n });
});

// ---- clean IP ----
const CF_CANDIDATES = ['104.16','104.17','104.18','104.19','104.20','104.21','172.67','162.159','188.114','108.162','141.101','190.93'].flatMap((h) => [4, 65].map((o3) => h + '.' + o3 + '.44'));
let cleanipCache = { v: null, t: 0 };
router.get('/cleanip', async (req, res) => {
  if (cleanipCache.v && Date.now() - cleanipCache.t < 600000) return res.json(cleanipCache.v);
  const sources = ['https://addressesapi.090227.xyz/CloudFlareYes', 'https://ipdb.api.030101.xyz/?type=bestcfip&country=false'];
  let out = [];
  for (const src of sources) {
    try {
      const r = await fetch(src, { headers: { 'user-agent': 'WolfEmpire' }, signal: AbortSignal.timeout(5000) });
      if (!r.ok) continue;
      const t = await r.text();
      const seen = new Set(), ips = [];
      for (const x of t.split(/[\n,]+/)) {
        const m = x.trim().match(/^((?:\d{1,3}\.){3}\d{1,3}|[a-z0-9-]+(?:\.[a-z0-9-]+)+)(?::(\d{2,5}))?(?:#(\d{1,4}))?/i);
        if (!m) continue;
        const ip = m[1] + (m[2] ? ':' + m[2] : '');
        if (seen.has(ip)) continue;
        seen.add(ip);
        ips.push({ ip, ms: m[3] ? Number(m[3]) : 0 });
        if (ips.length >= 24) break;
      }
      if (ips.length) { out = ips.slice(0, 24); break; }
    } catch {}
  }
  if (!out.length) out = CF_CANDIDATES.map((ip) => ({ ip, ms: 0 }));
  cleanipCache = { v: out, t: Date.now() };
  res.json(out);
});

// ---- ping test (new feature) ----
router.get('/ping', async (req, res) => {
  const host = String(req.query.host || '');
  if (!host) return res.status(400).json({ error: 'host required' });
  try {
    const t0 = performance.now();
    const sock = require('net').connect(443, host);
    sock.setTimeout(4000);
    await new Promise((resolve, reject) => { sock.on('connect', resolve); sock.on('error', reject); sock.on('timeout', () => reject(new Error('timeout'))); });
    sock.destroy();
    res.json({ host, ms: Math.round(performance.now() - t0) });
  } catch (e) { res.json({ host, ms: null, error: e.message }); }
});

// ---- settings ----
router.get('/settings', async (req, res) => res.json(await Settings.all()));
router.post('/settings', async (req, res) => {
  const b = req.body || {};
  for (const [k, v] of Object.entries(b)) await Settings.set(k, v);
  res.json({ ok: true });
});

// ---- sub handler (serves sub link + ?view GUI page) ----
async function serveSub(req, res, id) {
  id = id.toLowerCase();
  if (!/^[0-9a-f-]{36}$/.test(id)) return res.status(404).send('Not found');
  const u = await Users.get(id);
  if (!u) return res.status(403).send('Forbidden');
  const only = (req.query.proto || '').split(',').filter((x) => PROTOS.includes(x));
  const host = req.hostname || cfg.PUBLIC_URL.replace(/^https?:\/\//, '') || 'localhost';
  const links = makeLinks(id, u, host, await Nodes.list(), only.length ? only : null);
  const totals = await Usage.totals();
  const usage = totals[id] || { up: 0, dn: 0 };
  const subUrl = (cfg.PUBLIC_URL || ('https://' + host)) + cfg.sec + '/sub/' + id;

  const accept = req.headers.accept || '';
  if (accept.includes('text/html') || req.query.view !== undefined) {
    const tot = usage.up + usage.dn, left = u.q > 0 ? Math.max(0, u.q - tot) : 0;
    const SUB_PAGE = require('./pages-sub').SUB_PAGE;
    const html = SUB_PAGE({
      id, name: u.name, on: u.on, exp: u.exp || 0, q: u.q,
      up: usage.up, dn: usage.dn, tot,
      upS: fmtBytes(usage.up), dnS: fmtBytes(usage.dn), totS: fmtBytes(tot),
      qS: fmtBytes(u.q), left, leftS: fmtBytes(left),
      expS: u.exp ? new Date(u.exp).toLocaleDateString('fa-IR') : 'نامحدود',
      expired: !!(u.exp && u.exp < Date.now()),
      leftD: u.exp ? Math.max(0, Math.ceil((u.exp - Date.now()) / 864e5)) + ' روز' : '',
      sub: subUrl,
      multi_device: u.multi_device, auto_renew: u.auto_renew, tg_id: u.tg_id,
      days30: await Usage.daysByUser(id),
      links: links.map((l) => ({ p: PKEY[l.proto].toUpperCase(), tag: l.tag + ' · ' + PKEY[l.proto].toUpperCase(), link: l.link })),
    });
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('X-Robots-Tag', 'noindex, nofollow');
    res.send(html);
    return;
  }
  // raw sub (base64) with subscription-userinfo header
  const hdr = `upload=${usage.up}; download=${usage.dn}; total=${u.q > 0 ? u.q : 0}; expire=${u.exp ? Math.floor(u.exp / 1000) : 0}`;
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  res.setHeader(SUB_HDR, hdr);
  res.send(Buffer.from(links.map((l) => l.link).join('\n')).toString('base64'));
}

module.exports = { router, serveSub };
