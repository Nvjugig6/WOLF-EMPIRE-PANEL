// ============================================================================
//  db.js — PostgreSQL pool + helpers  👑🐺🔥
// ============================================================================
const { Pool } = require('pg');
const cfg = require('./config');

if (!cfg.DATABASE_URL) {
  console.error('❌ DATABASE_URL is not set. Copy .env.example to .env and fill it.');
  process.exit(1);
}

const pool = new Pool({
  connectionString: cfg.DATABASE_URL,
  ssl: cfg.DATABASE_URL.includes('sslmode=disable') ? false : { rejectUnauthorized: false },
  max: 12,
  idleTimeoutMillis: 30000,
});

pool.on('error', (err) => console.error('pg pool error:', err.message));

const q = (text, params) => pool.query(text, params);

// Users
const Users = {
  async list() {
    const r = await q('SELECT * FROM users ORDER BY created DESC');
    return r.rows.map((row) => ({ id: row.id, name: row.name, on: row.on, exp: Number(row.exp), created: Number(row.created), q: Number(row.quota), multi_device: row.multi_device, auto_renew: row.auto_renew, tg_id: row.tg_id, note: row.note, referrer: row.referrer }));
  },
  async get(id) {
    const r = await q('SELECT * FROM users WHERE id=$1', [id]);
    if (!r.rows.length) return null;
    const row = r.rows[0];
    return { id: row.id, name: row.name, on: row.on, exp: Number(row.exp), created: Number(row.created), q: Number(row.quota), multi_device: row.multi_device, auto_renew: row.auto_renew, tg_id: row.tg_id, note: row.note, referrer: row.referrer };
  },
  async getByTg(tgId) {
    const r = await q('SELECT * FROM users WHERE tg_id=$1', [tgId]);
    if (!r.rows.length) return null;
    const row = r.rows[0];
    return { id: row.id, name: row.name, on: row.on, exp: Number(row.exp), created: Number(row.created), q: Number(row.quota), multi_device: row.multi_device, auto_renew: row.auto_renew, tg_id: row.tg_id, note: row.note, referrer: row.referrer };
  },
  async create({ name, days, quotaGB, tg_id, referrer }) {
    const id = require('crypto').randomUUID();
    const exp = days > 0 ? Date.now() + days * 864e5 : 0;
    const qBytes = Math.max(0, quotaGB || 0) * 1073741824;
    await q('INSERT INTO users(id,name,exp,created,quota,tg_id,referrer) VALUES($1,$2,$3,$4,$5,$6,$7)', [id, String(name || 'user').slice(0, 40), exp, Date.now(), qBytes, tg_id || null, referrer || null]);
    return this.get(id);
  },
  async update(id, patch) {
    const u = await this.get(id);
    if (!u) return null;
    const fields = [];
    const vals = [];
    let i = 1;
    if (patch.on !== undefined) { fields.push(`"on"=$${i++}`); vals.push(patch.on); }
    if (patch.days !== undefined) { const d = Number(patch.days) || 0; fields.push(`exp=$${i++}`); vals.push(d > 0 ? Date.now() + d * 864e5 : 0); }
    if (patch.quota !== undefined) { fields.push(`quota=$${i++}`); vals.push(Math.max(0, Number(patch.quota) || 0) * 1073741824); }
    if (patch.multi_device !== undefined) { fields.push(`multi_device=$${i++}`); vals.push(patch.multi_device); }
    if (patch.auto_renew !== undefined) { fields.push(`auto_renew=$${i++}`); vals.push(patch.auto_renew); }
    if (patch.tg_id !== undefined) { fields.push(`tg_id=$${i++}`); vals.push(patch.tg_id); }
    if (patch.note !== undefined) { fields.push(`note=$${i++}`); vals.push(String(patch.note).slice(0, 200)); }
    if (patch.extend_days !== undefined) { const cur = u.exp && u.exp > Date.now() ? u.exp : Date.now(); fields.push(`exp=$${i++}`); vals.push(cur + Number(patch.extend_days) * 864e5); }
    if (!fields.length) return u;
    vals.push(id);
    await q(`UPDATE users SET ${fields.join(',')} WHERE id=$${i}`, vals);
    return this.get(id);
  },
  async remove(id) { await q('DELETE FROM users WHERE id=$1', [id]); return true; },
};

// Nodes (endpoints)
const Nodes = {
  async list() {
    const r = await q('SELECT * FROM nodes ORDER BY created DESC');
    return r.rows.map((row) => ({ tag: row.tag, address: row.address, port: row.port, proxyip: row.proxyip }));
  },
  async upsert(node) {
    await q('INSERT INTO nodes(tag,address,port,proxyip,created) VALUES($1,$2,$3,$4,$5) ON CONFLICT(tag) DO UPDATE SET address=$2,port=$3,proxyip=$4', [node.tag, node.address || '', Number(node.port) || 443, node.proxyip || '', Date.now()]);
    return this.list();
  },
  async remove(tag) { await q('DELETE FROM nodes WHERE tag=$1', [tag]); return this.list(); },
  async get(tag) { const r = await q('SELECT * FROM nodes WHERE tag=$1', [tag]); return r.rows.length ? r.rows[0] : null; },
};

// Usage
const Usage = {
  async add(id, up, dn) {
    if (!up && !dn) return;
    const day = new Date().toISOString().slice(0, 10);
    await q('INSERT INTO usage(day,uid,up,dn) VALUES($1,$2,$3,$4) ON CONFLICT(day,uid) DO UPDATE SET up=usage.up+$3, dn=usage.dn+$4', [day, id, up, dn]);
    // update live session too
    await q('UPDATE sessions SET up=up+$2, dn=dn+$3 WHERE uid=$1 AND live=TRUE', [id, up, dn]);
  },
  async totals() {
    const r = await q('SELECT uid, SUM(up) up, SUM(dn) dn FROM usage GROUP BY uid');
    const v = {};
    for (const row of r.rows) v[row.uid] = { up: Number(row.up), dn: Number(row.dn) };
    return v;
  },
  async totals30d() {
    const r = await q("SELECT day, uid, up, dn FROM usage WHERE day >= CURRENT_DATE - INTERVAL '30 days' ORDER BY day");
    return r.rows;
  },
  async daysByUser(id) {
    const r = await q("SELECT day, up, dn FROM usage WHERE uid=$1 AND day >= CURRENT_DATE - INTERVAL '30 days' ORDER BY day", [id]);
    return r.rows.map((row) => ({ day: row.day, up: Number(row.up), dn: Number(row.dn) }));
  },
  async reset() { await q('DELETE FROM usage'); return true; },
};

// Sessions (live connections)
const Sessions = {
  async open(uid, proto, peer) {
    const r = await q('INSERT INTO sessions(uid,proto,peer,started,up,dn,live) VALUES($1,$2,$3,$4,0,0,TRUE) RETURNING id', [uid, proto, peer || '', Date.now()]);
    return r.rows[0].id;
  },
  async close(id) { await q('UPDATE sessions SET live=FALSE WHERE id=$1', [id]); },
  async countLive(uid) {
    const r = await q('SELECT COUNT(*) c FROM sessions WHERE uid=$1 AND live=TRUE', [uid]);
    return Number(r.rows[0].c);
  },
  async listByUser(uid) {
    const r = await q('SELECT * FROM sessions WHERE uid=$1 ORDER BY started DESC LIMIT 20', [uid]);
    return r.rows.map((row) => ({ id: row.id, proto: row.proto, peer: row.peer, started: Number(row.started), up: Number(row.up), dn: Number(row.dn), live: row.live }));
  },
};

// Referrals
const Referrals = {
  async award(referrer, referred, days) {
    await q('INSERT INTO referrals(referrer,referred,awarded,created) VALUES($1,$2,TRUE,$3) ON CONFLICT(referred) DO NOTHING', [referrer, referred, Date.now()]);
    await Users.update(referrer, { extend_days: days });
  },
  async stats(referrer) {
    const r = await q('SELECT COUNT(*) c FROM referrals WHERE referrer=$1', [referrer]);
    return Number(r.rows[0].c);
  },
};

// Notifications
const Notif = {
  async sentRecently(uid, kind, ms) {
    const r = await q('SELECT id FROM notifications WHERE uid=$1 AND kind=$2 AND sent>$3 LIMIT 1', [uid, kind, Date.now() - ms]);
    return r.rows.length > 0;
  },
  async log(uid, kind) { await q('INSERT INTO notifications(uid,kind,sent) VALUES($1,$2,$3)', [uid, kind, Date.now()]); },
};

// Activity log
const Activity = {
  async add(msg, meta) { await q('INSERT INTO activity(msg,meta,t) VALUES($1,$2,$3)', [msg, meta || '', Date.now()]); },
  async recent(limit = 50) {
    const r = await q('SELECT * FROM activity ORDER BY t DESC LIMIT $1', [limit]);
    return r.rows.map((row) => ({ msg: row.msg, meta: row.meta, t: Number(row.t) }));
  },
};

// Settings
const Settings = {
  async all() {
    const r = await q('SELECT k,v FROM settings');
    const o = {}; for (const row of r.rows) o[row.k] = row.v; return o;
  },
  async get(k, def) { const r = await q('SELECT v FROM settings WHERE k=$1', [k]); return r.rows.length ? r.rows[0].v : def; },
  async set(k, v) { await q('INSERT INTO settings(k,v) VALUES($1,$2) ON CONFLICT(k) DO UPDATE SET v=$2', [k, String(v)]); },
};

module.exports = { pool, q, Users, Nodes, Usage, Sessions, Referrals, Notif, Activity, Settings };
