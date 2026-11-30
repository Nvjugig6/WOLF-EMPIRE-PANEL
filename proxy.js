// ============================================================================
//  proxy.js — REAL VLESS/VMess/Trojan/Shadowsocks engine (Node port)  👑🐺🔥
//  Crypto helpers ported verbatim from the Cloudflare Worker — they use
//  globalThis.crypto.subtle which Node 18+ provides. The relay layer swaps
//  cloudflare:sockets -> node:net and WebSocketPair -> ws.
// ============================================================================
const net = require('net');
const tls = require('tls');
const cfg = require('./config');
const { Users, Nodes, Usage, Sessions } = require('./db');

const te = new TextEncoder(), td = new TextDecoder();
const s = (...codes) => String.fromCharCode(...codes);

// protocol name obfuscation (kept from worker)
const P_VL = s(118, 108, 101, 115, 115);
const P_VM = s(118, 109, 101, 115, 115);
const P_SS = s(115, 104, 97, 100, 111, 119, 115, 111, 99, 107, 115);
const P_TR = s(116, 114, 111, 106, 97, 110);
const PROTOS = [P_VL, P_VM, P_SS, P_TR];
const PMAP = { v: P_VL, m: P_VM, s: P_SS, t: P_TR };
const PKEY = { [P_VL]: 'v', [P_VM]: 'm', [P_SS]: 's', [P_TR]: 't' };

const TLS_PORTS = [443, 2053, 2083, 2087, 2096, 8443];
const HOST_RE = /^[a-z0-9.:-]{1,253}$/i;
const SS_METHOD = ['aes', '128', 'gcm'].join('-');
const VM_UUID_SALT = ['c48619fe', '8f02', '49e0', 'b9e9', 'edf763e17e21'].join('-');
const SUB_HDR = ['subscription', 'userinfo'].join('-');
const DOH_URL = cfg.DOH_URL;

const cat = (...a) => { const o = new Uint8Array(a.reduce((acc, x) => acc + x.length, 0)); let p = 0; for (const x of a) { o.set(x, p); p += x.length; } return o; };
const sha = async (alg, d) => new Uint8Array(await crypto.subtle.digest(alg, d));
const b64 = (str) => { let b = ''; for (const x of te.encode(str)) b += String.fromCharCode(x); return Buffer.from(b, 'binary').toString('base64'); };
function safeEq(a, b) { a = String(a); b = String(b); let r = a.length === b.length; for (let i = 0; i < Math.max(a.length, b.length); i++) r = r && a.charCodeAt(i) === b.charCodeAt(i); return r; }

function readAddr(b, o, t, T) {
  let addr;
  if (t === T[0]) { if (o + 4 > b.length) return null; addr = Array.from(b.subarray(o, o + 4)).join('.'); o += 4; }
  else if (t === T[1]) { const l = b[o++]; addr = td.decode(b.subarray(o, o + l)); o += l; }
  else if (t === T[2]) {
    if (o + 16 > b.length) return null;
    const dv = new DataView(b.buffer, b.byteOffset + o, 16), a = [];
    for (let i = 0; i < 8; i++) a.push(dv.getUint16(i * 2).toString(16));
    addr = a.join(':'); o += 16;
  } else return null;
  return o > b.length ? null : { addr, o };
}
function uuidBytes(id) { const h = id.replace(/-/g, ''); return Uint8Array.from(h.match(/../g), (x) => parseInt(x, 16)); }
function crc32(b) { let c = -1; for (const x of b) { c ^= x; for (let i = 0; i < 8; i++) c = c & 1 ? (c >>> 1) ^ 0xedb88320 : c >>> 1; } return ~c >>> 0; }
async function gcm(mode, key, iv, data, aad) {
  const k = await crypto.subtle.importKey('raw', key, 'AES-GCM', false, [mode]);
  const o = { name: 'AES-GCM', iv }; if (aad) o.additionalData = aad;
  return new Uint8Array(await crypto.subtle[mode](o, k, data));
}
async function ecbDecBlock(key, blk) {
  const k = await crypto.subtle.importKey('raw', key, 'AES-CBC', false, ['encrypt', 'decrypt']), iv = new Uint8Array(16);
  const x = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-CBC', iv }, k, blk.map((v) => v ^ 16))).slice(0, 16);
  return new Uint8Array(await crypto.subtle.decrypt({ name: 'AES-CBC', iv }, k, cat(blk, x))).slice(0, 16);
}
async function hmacWith(hash, key, msg) {
  if (key.length > 64) key = await hash(key);
  const k = new Uint8Array(64); k.set(key);
  return hash(cat(k.map((x) => x ^ 0x5c), await hash(cat(k.map((x) => x ^ 0x36), msg))));
}
const K_SALT = [s(86, 77, 101, 115, 115), 'AEAD', 'KDF'].join(' ');
function kdf(key, ...path) {
  let hash = (d) => hmacWith((x) => sha('SHA-256', x), te.encode(K_SALT), d);
  for (const p of path) { const prev = hash, pk = typeof p === 'string' ? te.encode(p) : p; hash = (d) => hmacWith(prev, pk, d); }
  return hash(key);
}

// ---- protocol parsers (verbatim from worker) ----
function pVL(id) {
  let ready = false, hdr = null;
  return {
    async feed(c) {
      if (ready) return { data: [c] };
      if (c.length < 24) throw new Error('short');
      if (uuidBytes(id).some((v, i) => v !== c[1 + i])) throw new Error('mismatch');
      let o = 18 + c[17];
      const cmd = c[o++], port = (c[o] << 8) | c[o + 1], r = readAddr(c, o + 3, c[o + 2], [1, 2, 3]);
      if (!r) throw new Error('bad addr');
      ready = true; hdr = new Uint8Array([c[0], 0]);
      const rest = c.subarray(r.o);
      if (cmd === 2) { if (port !== 53) throw new Error('udp'); return { udp: true, data: [rest] }; }
      if (cmd !== 1) throw new Error('cmd');
      return { target: { host: r.addr, port }, data: [rest] };
    },
    async wrap(c) { if (!hdr) return c; const o = cat(hdr, c); hdr = null; return o; },
  };
}

function pTR() {
  let ready = false;
  return {
    async feed(c) {
      if (ready) return { data: [c] };
      if (c.length < 64 || c[56] !== 13 || c[57] !== 10 || c[58] !== 1) throw new Error('bad header');
      const r = readAddr(c, 60, c[59], [1, 3, 4]);
      if (!r || r.o + 4 > c.length) throw new Error('bad addr');
      ready = true;
      return { target: { host: r.addr, port: (c[r.o] << 8) | c[r.o + 1] }, data: [c.subarray(r.o + 4)] };
    },
    async wrap(c) { return c; },
  };
}

// VMess AEAD + data plane (verbatim from worker)
const KC = [0x0000000000000001n,0x0000000000008082n,0x800000000000808an,0x8000000080008000n,0x000000000000808bn,0x0000000080000001n,0x8000000080008081n,0x8000000000008009n,0x000000000000008an,0x0000000000000088n,0x0000000080008009n,0x000000008000000an,0x000000008000808bn,0x800000000000008bn,0x8000000000008089n,0x8000000000008003n,0x8000000000008002n,0x8000000000000080n,0x000000000000800an,0x800000008000000an,0x8000000080008081n,0x8000000000008080n,0x0000000080000001n,0x8000000080008008n];
const ROT = [[0,36,3,41,18],[1,44,10,45,2],[62,6,43,15,61],[28,55,25,21,56],[27,20,39,8,14]];
const M64 = (1n << 64n) - 1n;
const rotl = (x, n) => { const u = BigInt.asUintN(64, x); return n ? ((u << BigInt(n)) | (u >> BigInt(64 - n))) & M64 : u; };
function keccakF(S) {
  const B = new BigInt64Array(25), C = new BigInt64Array(5);
  for (let i = 0; i < 24; i++) {
    for (let x = 0; x < 5; x++) C[x] = S[x] ^ S[x+5] ^ S[x+10] ^ S[x+15] ^ S[x+20];
    for (let x = 0; x < 5; x++) { const d = C[(x+4)%5] ^ rotl(C[(x+1)%5], 1); for (let y = 0; y < 25; y += 5) S[y+x] ^= d; }
    for (let x = 0; x < 5; x++) for (let y = 0; y < 5; y++) B[y + 5*((2*x + 3*y) % 5)] = rotl(S[x + 5*y], ROT[x][y]);
    for (let y = 0; y < 5; y++) for (let x = 0; x < 5; x++) S[x + 5*y] = B[x + 5*y] ^ ((~B[(x+1)%5 + 5*y]) & B[(x+2)%5 + 5*y]);
    S[0] ^= KC[i];
  }
}
function makeShake(seed) {
  const S = new BigInt64Array(25), bdv = new DataView(new Uint8Array(168).buffer), blk = new Uint8Array(bdv.buffer);
  blk.set(seed); blk[seed.length] = 0x1f; blk[167] |= 0x80;
  for (let i = 0; i < 21; i++) S[i] ^= bdv.getBigInt64(i * 8, true);
  keccakF(S);
  let q = new Uint8Array(0), pos = 0;
  const more = () => {
    const o = new Uint8Array(168), od = new DataView(o.buffer);
    for (let i = 0; i < 21; i++) od.setBigInt64(i * 8, S[i], true);
    keccakF(S);
    q = cat(q.subarray(pos), o); pos = 0;
  };
  return { next2() { if (pos + 2 > q.length) more(); const v = (q[pos] << 8) | q[pos+1]; pos += 2; return v; } };
}
const gcmNonce = (iv, count) => { const n = iv.slice(0, 12); n[0] = count >> 8; n[1] = count & 255; return n; };
async function vmGcm(mode, key, iv, count, data) {
  const k = await crypto.subtle.importKey('raw', key, 'AES-GCM', false, [mode]);
  return new Uint8Array(await crypto.subtle[mode]({ name: 'AES-GCM', iv: gcmNonce(iv, count) }, k, data));
}
async function dpFeed(dp, c) {
  dp.cbuf = cat(dp.cbuf, c);
  const out = [];
  for (;;) {
    if (dp.clen < 0) {
      if (dp.cbuf.length < 2) break;
      const pad = dp.gpad ? dp.cshake.next2() % 64 : 0;
      const mk = dp.mask ? dp.cshake.next2() : 0;
      const L = ((dp.cbuf[0] << 8) | dp.cbuf[1]) ^ mk;
      dp.cbuf = dp.cbuf.subarray(2);
      dp.clen = L; dp.cpad = pad;
      if (dp.clen === 16 + dp.cpad) { dp.done = true; break; }
      if (dp.clen > 0x3fff) throw new Error('len');
    }
    if (dp.cbuf.length < dp.clen) break;
    const body = dp.cbuf.subarray(0, dp.clen - dp.cpad);
    dp.cbuf = dp.cbuf.subarray(dp.clen);
    dp.clen = -1;
    out.push(await vmGcm('decrypt', dp.cKey, dp.cIv, dp.ccount++, body));
  }
  if (!out.length) return { data: [] };
  return { target: dp.tgt, data: out };
}
async function encChunk(dp, c) {
  const out = [];
  for (let o = 0; o < c.length || !out.length; o += 1900) {
    const piece = c.subarray(o, Math.min(o + 1900, c.length));
    const pad = dp.gpad ? dp.rshake.next2() % 64 : 0;
    const mk = dp.mask ? dp.rshake.next2() : 0;
    const size = piece.length + 16 + pad;
    out.push(new Uint8Array([(size ^ mk) >> 8, (size ^ mk) & 255]));
    out.push(await vmGcm('encrypt', dp.rk, dp.riv, dp.rcount++, piece));
    if (pad) out.push(new Uint8Array(pad));
    if (o + 1900 >= c.length) break;
  }
  return cat(...out);
}

function pVM(id) {
  let buf = new Uint8Array(0), ready = false, resp = null, dp = null, target = null;
  const K1 = ['AES', 'Auth', 'ID', 'Encryption'].join(' ');
  const K2 = [s(86, 77, 101, 115, 115), 'Header', 'AEAD', 'Key_Length'].join(' ');
  const K3 = [s(86, 77, 101, 115, 115), 'Header', 'AEAD', 'Nonce_Length'].join(' ');
  const K4 = [s(86, 77, 101, 115, 115), 'Header', 'AEAD', 'Key'].join(' ');
  const K5 = [s(86, 77, 101, 115, 115), 'Header', 'AEAD', 'Nonce'].join(' ');
  const R1 = ['AEAD', 'Resp', 'Header', 'Len', 'Key'].join(' ');
  const R2 = ['AEAD', 'Resp', 'Header', 'Len', 'IV'].join(' ');
  const R3 = ['AEAD', 'Resp', 'Header', 'Key'].join(' ');
  const R4 = ['AEAD', 'Resp', 'Header', 'IV'].join(' ');
  return {
    async feed(c) {
      if (ready) return dp ? dpFeed(dp, c) : { data: [c] };
      buf = cat(buf, c);
      if (buf.length < 42) return { data: [] };
      const cmdKey = await sha('MD5', cat(uuidBytes(id), te.encode(VM_UUID_SALT)));
      const authid = buf.slice(0, 16), nonce = buf.slice(34, 42);
      const a = await ecbDecBlock((await kdf(cmdKey, K1)).slice(0, 16), authid);
      const dv = new DataView(a.buffer), ts = dv.getUint32(0) * 4294967296 + dv.getUint32(4);
      if (crc32(a.subarray(0, 12)) !== dv.getUint32(12) || Math.abs(Date.now() / 1000 - ts) > 120) throw new Error('auth');
      const lk = (await kdf(cmdKey, K2, authid, nonce)).slice(0, 16);
      const ln = (await kdf(cmdKey, K3, authid, nonce)).slice(0, 12);
      const lp = await gcm('decrypt', lk, ln, buf.slice(16, 34), authid);
      const hl = (lp[0] << 8) | lp[1];
      if (buf.length < 42 + hl + 16) return { data: [] };
      const hk = (await kdf(cmdKey, K4, authid, nonce)).slice(0, 16);
      const hn = (await kdf(cmdKey, K5, authid, nonce)).slice(0, 12);
      const h = await gcm('decrypt', hk, hn, buf.slice(42, 42 + hl + 16), authid);
      if (h[0] !== 1) throw new Error('ver');
      const sec = h[35] & 15, opt = h[34];
      if (h[37] !== 1) throw new Error('tcp');
      const r = readAddr(h, 41, h[40], [1, 2, 3]);
      if (!r) throw new Error('addr');
      target = { host: r.addr, port: (h[38] << 8) | h[39] };
      resp = { iv: h.slice(1, 17), key: h.slice(17, 33), v: h[33] };
      if (opt & 1) {
        if (sec !== 3) throw new Error('sec ' + sec);
        if (opt & 2) throw new Error('authlen');
        dp = {
          mask: !!(opt & 4), gpad: !!(opt & 8),
          cKey: resp.key, cIv: resp.iv,
          rk: (await sha('SHA-256', resp.key)).slice(0, 16),
          riv: (await sha('SHA-256', resp.iv)).slice(0, 16),
          cshake: (opt & 4) || (opt & 8) ? makeShake(resp.iv) : null,
          ccount: 0, cbuf: new Uint8Array(0), clen: -1, cpad: 0,
          rshake: (opt & 4) || (opt & 8) ? makeShake((await sha('SHA-256', resp.iv)).slice(0, 16)) : null,
          rcount: 0, rhdr: false, done: false, tgt: target,
        };
      } else {
        if (sec !== 5 && sec !== 6) throw new Error('sec ' + sec);
      }
      ready = true;
      const rest = buf.subarray(42 + hl + 16);
      if (dp) return dpFeed(dp, rest);
      return { target, data: [rest] };
    },
    async wrap(c) {
      if (!resp) return c;
      const { iv, key, v } = resp;
      const bk = (await sha('SHA-256', key)).slice(0, 16), bi = (await sha('SHA-256', iv)).slice(0, 16);
      const l = await gcm('encrypt', (await kdf(bk, R1)).slice(0, 16), (await kdf(bi, R2)).slice(0, 12), new Uint8Array([0, 4]));
      const p = await gcm('encrypt', (await kdf(bk, R3)).slice(0, 16), (await kdf(bi, R4)).slice(0, 12), new Uint8Array([v, 0, 0, 0]));
      const hdr = cat(l, p);
      if (!dp) { resp = null; return cat(hdr, c); }
      if (!c.length) { dp.rhdr = true; return hdr; }
      if (dp.rhdr) return encChunk(dp, c);
      dp.rhdr = true;
      return cat(hdr, await encChunk(dp, c));
    },
    async term() {
      if (!dp || !dp.rhdr || dp.done) return null;
      dp.done = true;
      return encChunk(dp, new Uint8Array(0));
    },
  };
}

function pSS(id) {
  const KL = 16, inc = (n) => { for (let i = 11; i >= 0; i--) { n[i] = (n[i] + 1) & 255; if (n[i]) break; } };
  let buf = new Uint8Array(0), dk = null, dn = new Uint8Array(12), len = -1, got = false, ek = null, en = new Uint8Array(12);
  const derive = async (salt) => {
    const ikm = await crypto.subtle.importKey('raw', await sha('MD5', te.encode(id)), 'HKDF', false, ['deriveKey']);
    return crypto.subtle.deriveKey({ name: 'HKDF', hash: 'SHA-1', salt, info: te.encode(['ss', 'subkey'].join('-')) }, ikm, { name: 'AES-GCM', length: 128 }, false, ['encrypt', 'decrypt']);
  };
  const dec = async (d) => { const p = new Uint8Array(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: dn }, dk, d)); inc(dn); return p; };
  const enc = async (d) => { const p = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv: en }, ek, d)); inc(en); return p; };
  return {
    async feed(c) {
      buf = cat(buf, c);
      const data = []; let target;
      if (!dk) { if (buf.length < KL) return { data }; dk = await derive(buf.slice(0, KL)); buf = buf.slice(KL); }
      for (;;) {
        if (len < 0) { if (buf.length < 18) break; const l = await dec(buf.slice(0, 18)); len = (l[0] << 8) | l[1]; buf = buf.slice(18); if (len > 0x3fff) throw new Error('len'); }
        if (buf.length < len + 16) break;
        const p = await dec(buf.slice(0, len + 16)); buf = buf.slice(len + 16); len = -1;
        if (!got) {
          const r = readAddr(p, 1, p[0], [1, 3, 4]);
          if (!r || r.o + 2 > p.length) throw new Error('addr');
          got = true; target = { host: r.addr, port: (p[r.o] << 8) | p[r.o + 1] }; data.push(p.subarray(r.o + 2));
        } else data.push(p);
      }
      return { target, data };
    },
    async wrap(c) {
      const out = [];
      if (!ek) { const salt = crypto.getRandomValues(new Uint8Array(KL)); ek = await derive(salt); out.push(salt); }
      for (let o = 0; o < c.length; o += 0x3fff) {
        const p = c.subarray(o, o + 0x3fff);
        out.push(await enc(new Uint8Array([p.length >> 8, p.length & 255])), await enc(p));
      }
      return cat(...out);
    },
  };
}

// ---- link builder (verbatim from worker, host param is the panel hostname) ----
function makeLinks(id, u, host, ext, only) {
  const list = ext.length ? ext : [{ tag: 'main', address: '', port: 443 }];
  const out = [];
  for (const e of list) for (const p of PROTOS) {
    if (only && !only.includes(p)) continue;
    const path = `/api/v1/stream/${e.tag}/${PKEY[p]}/${id}`;
    const add = e.address || host, port = e.port || 443;
    const name = `${u.name}-${e.tag}-${PKEY[p].toUpperCase()}`, frag = '#' + encodeURIComponent(name);
    const base = { security: 'tls', sni: host, fp: 'chrome', type: 'ws', host, path };
    let link;
    if (p === P_VL) link = `${P_VL}://${id}@${add}:${port}?${new URLSearchParams({ encryption: 'none', ...base })}${frag}`;
    else if (p === P_TR) link = `${P_TR}://${id}@${add}:${port}?${new URLSearchParams(base)}${frag}`;
    else if (p === P_VM) link = `${P_VM}://` + b64(JSON.stringify({ v: '2', ps: name, add, port: String(port), id, aid: '0', scy: SS_METHOD, net: 'ws', type: 'none', host, path, tls: 'tls', sni: host, fp: 'chrome', alpn: '' }));
    else link = `ss://${b64(SS_METHOD + ':' + id).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')}@${add}:${port}?${new URLSearchParams(base)}${frag}`;
    out.push({ proto: p, tag: e.tag, name, link });
  }
  return out;
}

const fmtBytes = (n) => { n = Number(n) || 0; if (n < 1024) return n + ' B'; const u = ['B', 'KB', 'MB', 'GB', 'TB']; let i = 0; while (n >= 1024 && i < u.length - 1) { n /= 1024; i++; } return (n >= 100 ? Math.round(n) : Math.round(n * 10) / 10) + ' ' + u[i]; };

// ============================================================================
//  RELAY — node:net + ws. Called from server.js on WebSocket upgrade.
// ============================================================================
async function handleStream(ws, req, proto, id, tag, host) {
  let u;
  try { u = await Users.get(id); } catch {}
  if (!u || !u.on) { ws.close(4403, 'Forbidden'); return; }
  if (u.exp && u.exp < Date.now()) { ws.close(4403, 'Expired'); return; }
  // multi-device check
  if (u.multi_device === false) {
    const live = await Sessions.countLive(id);
    if (live > 0) { ws.close(4403, 'Single device only'); return; }
  }
  // quota check
  if (u.q > 0) {
    const totals = await Usage.totals();
    const t = totals[id];
    if (t && t.up + t.dn >= u.q) { ws.close(4403, 'Quota exceeded'); return; }
  }

  const ext = (await Nodes.list()).find((x) => x.tag === tag);
  const proxyip = (ext && ext.proxyip) || cfg.PROXYIP || '';
  const sess = proto === P_VL ? pVL(id) : proto === P_VM ? pVM(id) : proto === P_TR ? pTR() : pSS(id);
  const st = { remote: null, udp: false, buf: Buffer.alloc(0), started: false, sessionId: null };
  let q = Promise.resolve();
  let closed = false;
  let sessionLogged = false;

  const end = () => {
    if (closed) return; closed = true;
    try { ws.close(); } catch {}
    try { if (st.remote) st.remote.destroy(); } catch {}
    if (sessionLogged && st.sessionId) Sessions.close(st.sessionId).catch(() => {});
  };

  const push = (d) => { q = q.then(() => onChunk(d)).catch((e) => { console.error('relay err:', e.message); end(); }); };

  function connectTcp(t, first, cb) {
    const open = (h, cb2) => {
      const isIp = /^\d+\.\d+\.\d+\.\d+$/.test(h) || h.includes(':');
      const sock = net.connect(t.port, h, () => cb2(null, sock));
      sock.on('error', cb2);
      sock.setTimeout(60000, () => cb2(new Error('timeout')));
      return sock;
    };
    open(t.host, (e1, sock1) => {
      if (!e1) return cb(null, sock1, false);
      if (!proxyip) return cb(e1);
      open(proxyip, (e2, sock2) => cb(e2, sock2, true));
    });
  }

  async function startTcp(t, first) {
    return new Promise((resolve) => {
      connectTcp(t, first, (err, sock, viaProxy) => {
        if (err) { end(); resolve(); return; }
        st.remote = sock;
        // open session row for multi-device tracking
        Sessions.open(id, proto, req.socket.remoteAddress || '').then((sid) => { st.sessionId = sid; sessionLogged = true; }).catch(() => {});
        if (first.length) sock.write(first);
        sock.on('data', (chunk) => {
          if (!chunk || !chunk.length) return;
          Usage.add(id, 0, chunk.length).catch(() => {});
          if (ws.readyState !== 1) { sock.destroy(); return; }
          sess.wrap(chunk).then((w) => { try { ws.send(w); } catch {} });
        });
        sock.on('close', async () => {
          if (sess.term && ws.readyState === 1) { try { const t2 = await sess.term(); if (t2) ws.send(t2); } catch {} }
          end(); resolve();
        });
        sock.on('error', () => { end(); resolve(); });
      });
    });
  }

  function doh(qb) {
    fetch(DOH_URL, { method: 'POST', headers: { 'content-type': 'application/dns-message' }, body: qb })
      .then((r) => r.arrayBuffer())
      .then(async (a) => {
        const r = new Uint8Array(a);
        if (ws.readyState === 1) { try { ws.send(await sess.wrap(cat(new Uint8Array([r.length >> 8, r.length & 255]), r))); } catch {} }
      }).catch(() => {});
  }
  function dns(c) {
    const m = cat(st.buf, c); let o = 0;
    while (m.length - o >= 2) {
      const l = (m[o] << 8) | m[o + 1];
      if (m.length - o - 2 < l) break;
      doh(m.slice(o + 2, o + 2 + l)); o += 2 + l;
    }
    st.buf = m.slice(o);
  }
  async function onChunk(d) {
    if (typeof d === 'string') return;
    if (Buffer.isBuffer(d)) d = new Uint8Array(d);
    const r = await sess.feed(d instanceof Uint8Array ? d : new Uint8Array(d));
    if (r.udp) st.udp = true;
    if (r.target && !st.started) { st.started = true; const f = cat(...r.data); Usage.add(id, f.length, 0).catch(() => {}); await startTcp(r.target, f); return; }
    for (const x of r.data) {
      if (!x.length) continue;
      Usage.add(id, x.length, 0).catch(() => {});
      if (st.udp) dns(x); else if (st.remote) st.remote.write(x);
    }
  }

  ws.on('message', (data, isBinary) => {
    if (isBinary) push(Buffer.isBuffer(data) ? new Uint8Array(data) : new Uint8Array(data));
    else push(Buffer.from(data, 'utf8'));
  });
  ws.on('close', () => end());
  ws.on('error', () => end());

  // early data from Sec-WebSocket-Protocol (some clients)
  const early = req.headers['sec-websocket-protocol'] || '';
  if (early) {
    try {
      const b = Buffer.from(early.replace(/-/g, '+').replace(/_/g, '/'), 'base64');
      push(new Uint8Array(b));
    } catch {}
  }
}

module.exports = { handleStream, makeLinks, fmtBytes, PROTOS, PKEY, PMAP, P_VL, P_VM, P_TR, P_SS, TLS_PORTS, HOST_RE, SUB_HDR, b64 };
