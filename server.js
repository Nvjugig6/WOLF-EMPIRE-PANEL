// ============================================================================
//  server.js — WOLF EMPIRE entry point  👑🐺🔥
//  Express (HTTP API + pages) + ws (WebSocket upgrade for the proxy engine)
//  + Telegram bot (polling or webhook).
// ============================================================================
const express = require('express');
const http = require('http');
const path = require('path');
const fs = require('fs');
const { WebSocketServer } = require('ws');
const cfg = require('./config');
const { pool } = require('./db');
const migrate = require('./migrate');
const api = require('./api');
const pages = require('./pages');
const { handleStream, PMAP } = require('./proxy');
const { requireAuth } = require('./auth');

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// trust proxy (cloady terminates TLS)
app.set('trust proxy', 1);

// ---- static logo ----
app.get((cfg.sec || '') + '/logo.svg', (req, res) => {
  res.setHeader('Content-Type', 'image/svg+xml');
  res.setHeader('Cache-Control', 'public, max-age=86400');
  res.send(pages.LOGO_SVG);
});

// ---- landing page ----
app.get('/', (req, res) => {
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  res.send(pages.COVER_PAGE);
});

// ---- sub handler (mounted at sec/sub/:id) ----
app.get(cfg.sec + '/sub/:id', (req, res) => api.serveSub(req, res, req.params.id));

// ---- API routes ----
app.use(cfg.apiPrefix, api.router);

// ---- admin panel page (requires auth via cookie; page itself shows login if not authed) ----
app.get(cfg.panelPath, (req, res) => {
  // serve the admin SPA; the SPA itself calls /api/* which enforces auth.
  // If not authed, the SPA's fetch gets 401 and redirects to login.
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  res.send(pages.PAGE());
});

// ---- login page (shown when /panel fetch fails with 401) ----
app.get(cfg.sec + '/login', (req, res) => {
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  res.send(pages.LOGIN);
});

// redirect root panel access
app.get(cfg.sec, (req, res) => res.redirect(cfg.panelPath));

// ---- 404 ----
app.use((req, res) => res.status(404).send('Not found'));

// ---- HTTP server + WebSocket upgrade ----
const server = http.createServer(app);
const wss = new WebSocketServer({ noServer: true });

server.on('upgrade', (req, socket, head) => {
  const url = new URL(req.url, 'http://localhost');
  const p = url.pathname;
  // stream path: /api/v1/stream/<tag>/<v|m|s|t>/<uuid>
  const m = p.match(/^\/api\/v1\/stream\/(?:([a-z0-9_-]{1,32})\/)?([vmst])\/([0-9a-f-]{36})$/i);
  if (!m) { socket.destroy(); return; }
  const proto = PMAP[m[2].toLowerCase()];
  const id = m[3].toLowerCase();
  const tag = (m[1] || '').toLowerCase();
  const host = req.headers.host || '';

  wss.handleUpgrade(req, socket, head, (ws) => {
    ws.binaryType = 'arraybuffer';
    handleStream(ws, req, proto, id, tag, host);
  });
});

// ---- start ----
async function start() {
  // migrate DB
  await migrate.run();

  server.listen(cfg.PORT, () => {
    console.log(`🐺🔥 WOLF EMPIRE listening on :${cfg.PORT}`);
    console.log(`   Landing : /`);
    console.log(`   Panel   : ${cfg.panelPath}`);
    console.log(`   Sub     : ${cfg.sec}/sub/<uuid>`);
    console.log(`   Stream  : /api/v1/stream/<tag>/<v|m|s|t>/<uuid>`);
  });

  // ---- Telegram bot ----
  if (cfg.BOT_TOKEN) {
    try {
      const bot = require('./bot');
      if (cfg.BOT_MODE === 'webhook') {
        const webhookUrl = (cfg.PUBLIC_URL || '') + cfg.sec + '/bot/webhook';
        await bot.telegram.setWebhook(webhookUrl);
        app.post(cfg.sec + '/bot/webhook', express.json(), (req, res) => {
          bot.handleUpdate(req.body, res);
        });
        console.log(`   Bot     : webhook @ ${webhookUrl}`);
      } else {
        await bot.launch();
        console.log(`   Bot     : long polling (BOT_TOKEN set)`);
      }
      // graceful stop
      const stop = () => { bot.stop('SIGINT'); process.exit(0); };
      process.once('SIGINT', stop);
      process.once('SIGTERM', stop);
    } catch (e) {
      console.error('   Bot     : FAILED to start —', e.message);
    }
  } else {
    console.log('   Bot     : disabled (no BOT_TOKEN)');
  }
}

start().catch((e) => { console.error('Startup failed:', e); process.exit(1); });
