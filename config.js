// ============================================================================
//  config.js — centralized env config for WOLF EMPIRE  👑🐺🔥
// ============================================================================
const path = require('path');
try { require('dotenv').config({ path: path.join(__dirname, '..', '.env') }); } catch {}

const sec = process.env.SECRET_PATH ? '/' + String(process.env.SECRET_PATH).replace(/^\/+|\/+$/g, '') : '';

module.exports = {
  PORT: Number(process.env.PORT) || 8080,
  NODE_ENV: process.env.NODE_ENV || 'development',
  PUBLIC_URL: (process.env.PUBLIC_URL || '').replace(/\/+$/, ''),
  sec,
  subPrefix: sec + '/sub/',
  panelPath: sec + '/panel',
  apiPrefix: sec + '/api',
  streamPrefix: '/api/v1/stream',

  DATABASE_URL: process.env.DATABASE_URL || '',
  ADMIN_USER: process.env.ADMIN_USER || 'admin',
  ADMIN_PASS: process.env.ADMIN_PASS || '',
  ADMIN_TOKEN: process.env.ADMIN_TOKEN || '',

  BOT_TOKEN: process.env.BOT_TOKEN || '',
  BOT_ADMINS: (process.env.BOT_ADMINS || '').split(',').map((x) => x.trim()).filter(Boolean).map(Number),
  SUPPORT_USERNAME: process.env.SUPPORT_USERNAME || 'Kmnbvczx0090',
  CHANNEL_URL: process.env.CHANNEL_URL || 'https://t.me/vpnstan1',
  BOT_MODE: process.env.BOT_MODE || 'poll',

  PROXYIP: process.env.PROXYIP || '',
  DOH_URL: process.env.DOH_URL || 'https://1.1.1.1/dns-query',
  SERVER_NAME: process.env.SERVER_NAME || 'Mr.Yosef',
};
