// ============================================================================
//  bot.js — Telegram bot for users + admins  👑🐺🔥
//  Commands: /start, /myid, /sub, /usage, /new, /qr, /ping, /referral,
//            /support, /channel, /help
//  Admin:    /users, /adduser, /deluser, /extend, /quota, /stats, /broadcast
// ============================================================================
const { Telegraf, Markup } = require('telegraf');
const QRCode = require('qrcode');
const cfg = require('./config');
const { Users, Nodes, Usage, Activity, Referrals, Settings } = require('./db');
const { makeLinks, fmtBytes, PKEY } = require('./proxy');

const bot = new Telegraf(cfg.BOT_TOKEN);
const ADMINS = new Set(cfg.BOT_ADMINS);
const isAdmin = (u) => ADMINS.has(u);

function fmtUser(u, totals) {
  const t = (totals && totals[u.id]) || { up: 0, dn: 0 };
  const tot = t.up + t.dn;
  const usedPct = u.q > 0 ? Math.min(100, (tot / u.q) * 100).toFixed(1) : '∞';
  const left = u.q > 0 ? fmtBytes(Math.max(0, u.q - tot)) : 'نامحدود';
  const expS = u.exp ? new Date(u.exp).toLocaleDateString('fa-IR') : 'نامحدود';
  const leftD = u.exp ? Math.max(0, Math.ceil((u.exp - Date.now()) / 864e5)) + ' روز' : '';
  return [
    `👑 اشتراک شما — MASTER YOUSEF WOLF EMPIRE`,
    ``,
    `👤 نام: ${u.name}`,
    `📊 وضعیت: ${u.on ? 'فعال ✅' : 'غیرفعال ❌'}`,
    `📅 انقضا: ${expS}${leftD ? ' (' + leftD + ')' : ''}`,
    `⬆️ آپلود: ${fmtBytes(t.up)}`,
    `⬇️ دانلود: ${fmtBytes(t.dn)}`,
    `📦 مصرف: ${fmtBytes(tot)} / ${u.q > 0 ? fmtBytes(u.q) : 'نامحدود'} (${usedPct}%)`,
    `✨ باقی‌مانده: ${left}`,
    `🔌 چند دستگاه: ${u.multi_device ? 'روشن' : 'خاموش'}`,
  ].join('\n');
}

// ---- /start ----
bot.start(async (ctx) => {
  const u = await Users.getByTg(ctx.from.id);
  const text = `🐺🔥 به ربات MASTER YOUSEF WOLF EMPIRE خوش آمدید!\n\n✨ به دنیای آزادی متصل شوید...\n\n${u ? 'اشتراک شما فعال است. برای مشاهده‌ی کانفیگ‌ها /sub را بزنید.' : 'برای خرید اشتراک با پشتیبانی در ارتباط باشید.'}`;
  await ctx.reply(text, Markup.keyboard([
    ['📱 کانفیگ‌های من', '📊 وضعیت اشتراک'],
    ['🆔 آیدی من', '💬 پشتیبانی'],
    ['📢 کانال ما', '❓ راهنما'],
  ]).resize());
});

bot.command('myid', (ctx) => ctx.reply(`🆔 آیدی تلگرام شما: \`${ctx.from.id}\``, { parse_mode: 'Markdown' }));

bot.command('support', (ctx) => ctx.reply(`💬 پشتیبانی: @${cfg.SUPPORT_USERNAME}`));
bot.command('channel', (ctx) => ctx.reply(`📢 کانال ما: ${cfg.CHANNEL_URL}`));
bot.command('help', (ctx) => ctx.reply([
  `❓ راهنمای ربات WOLF EMPIRE`,
  ``,
  `📱 کانفیگ‌های من — دریافت لینک ساب + QR`,
  `📊 وضعیت اشتراک — مشاهده‌ی مصرف و انقضا`,
  `🎁 معرفی دوستان — لینک دعوت و اعتبار`,
  `💬 پشتیبانی — ارتباط با ادمین`,
  ``,
  `دستورات: /sub /usage /referral /ping /support`,
].join('\n')));

// ---- /sub (configs + QR) ----
bot.command('sub', handleSub);
bot.hears('📱 کانفیگ‌های من', handleSub);
async function handleSub(ctx) {
  let u = await Users.getByTg(ctx.from.id);
  if (!u) return ctx.reply('❌ شما هنوز اشتراک ندارید. برای خرید با @' + cfg.SUPPORT_USERNAME + ' در ارتباط باشید.');
  if (!u.on) return ctx.reply('❌ اشتراک شما غیرفعال است.');
  const host = cfg.PUBLIC_URL.replace(/^https?:\/\//, '') || 'localhost';
  const links = makeLinks(u.id, u, host, await Nodes.list());
  const subUrl = (cfg.PUBLIC_URL || ('https://' + host)) + cfg.sec + '/sub/' + u.id;
  // QR
  try {
    const qrBuf = await QRCode.toBuffer(subUrl, { width: 512, margin: 2, color: { dark: '#160a28', light: '#ffffff' } });
    await ctx.replyWithPhoto({ source: qrBuf }, { caption: `📱 لینک ساب شما:\n\n\`${subUrl}\`\n\nروی دکمه‌ی زیر بزنید تا کپی شود.`, parse_mode: 'Markdown', ...Markup.inlineKeyboard([Markup.button.url('🔗 باز کردن صفحه‌ی ساب', subUrl), Markup.button.switchToChat('📋 کپی لینک ساب', subUrl)]) });
  } catch {
    await ctx.reply(`📱 لینک ساب شما:\n\n\`${subUrl}\`\n\nکانفیگ‌ها:\n${links.slice(0, 4).map((l) => l.link).join('\n')}`, { parse_mode: 'Markdown' });
  }
}

// ---- /usage (status) ----
bot.command('usage', handleUsage);
bot.hears('📊 وضعیت اشتراک', handleUsage);
async function handleUsage(ctx) {
  const u = await Users.getByTg(ctx.from.id);
  if (!u) return ctx.reply('❌ شما اشتراک ندارید.');
  const totals = await Usage.totals();
  await ctx.reply(fmtUser(u, totals), { parse_mode: 'HTML' });
}

// ---- referral ----
bot.command('referral', handleReferral);
bot.hears('🎁 معرفی دوستان', handleReferral);
async function handleReferral(ctx) {
  const u = await Users.getByTg(ctx.from.id);
  if (!u) return ctx.reply('❌ شما اشتراک ندارید.');
  const refLink = `https://t.me/${cfg.BOT_TOKEN.split(':')[0]}_bot?start=ref${u.id.replace(/-/g, '')}`;
  const count = await Referrals.stats(u.id);
  const credits = await Settings.get('referral_credit_days', '3');
  await ctx.reply([
    `🎁 سیستم معرفی دوستان — WOLF EMPIRE`,
    ``,
    `لینک دعوت شما:`,
    `${refLink}`,
    ``,
    `👥 تا کنون ${count} نفر با لینک شما عضو شده‌اند.`,
    `💎 برای هر دوست، ${credits} روز به اشتراک شما اضافه می‌شود.`,
  ].join('\n'));
}

bot.command('ping', async (ctx) => {
  const t = ctx.message.text.split(' ')[1];
  if (!t) return ctx.reply('استفاده: /ping <host>');
  const t0 = Date.now();
  try {
    const r = await fetch(`https://${t}/cdn-cgi/trace`, { signal: AbortSignal.timeout(4000) });
    await r.text();
    ctx.reply(`🏓 ${t}: ${Date.now() - t0}ms ✅`);
  } catch { ctx.reply(`🏓 ${t}: ناموفق ❌`); }
});

bot.hears('🆔 آیدی من', (ctx) => ctx.reply(`🆔 آیدی شما: \`${ctx.from.id}\``, { parse_mode: 'Markdown' }));
bot.hears('💬 پشتیبانی', (ctx) => ctx.reply(`💬 پشتیبانی: @${cfg.SUPPORT_USERNAME}`));
bot.hears('📢 کانال ما', (ctx) => ctx.reply(`📢 کانال ما: ${cfg.CHANNEL_URL}`));
bot.hears('❓ راهنما', (ctx) => bot.handleUpdate({ update_id: 0, message: { chat: ctx.chat, from: ctx.from, text: '/help' } }).catch(() => ctx.reply('دستورات: /sub /usage /referral')));

// handle /start ref<id> referral
bot.action(/ref(.+)/, async (ctx) => ctx.answerCbQuery('لینک کپی شد'));

// ---- ADMIN commands ----
bot.use(async (ctx, next) => {
  if (isAdmin(ctx.from?.id)) return next();
  // allow non-admin to proceed (the admin commands below will check again)
  return next();
});

bot.command('users', async (ctx) => {
  if (!isAdmin(ctx.from.id)) return;
  const us = await Users.list();
  const totals = await Usage.totals();
  const lines = us.slice(0, 20).map((u) => {
    const t = totals[u.id] || { up: 0, dn: 0 };
    return `• ${u.name} (${u.on ? '✅' : '❌'}) | ${fmtBytes((t.up || 0) + (t.dn || 0))}${u.q > 0 ? '/' + fmtBytes(u.q) : ''} | ${u.exp ? Math.ceil((u.exp - Date.now()) / 864e5) + 'روز' : '∞'}`;
  });
  await ctx.reply(`👥 کاربران (${us.length}):\n\n${lines.join('\n') || 'خالی'}`);
});

bot.command('adduser', async (ctx) => {
  if (!isAdmin(ctx.from.id)) return;
  const args = ctx.message.text.split(/\s+/).slice(1);
  // /adduser <name> <days> <quotaGB>
  if (args.length < 1) return ctx.reply('استفاده: /adduser <name> <days> <quotaGB>');
  const [name, days, quota] = args;
  const u = await Users.create({ name, days: Number(days) || 30, quotaGB: Number(quota) || 0 });
  await Activity.add('کاربر ساخته شد (ربات)', name);
  await ctx.reply(`✅ کاربر ساخته شد:\nنام: ${u.name}\nUUID: \`${u.id}\`\nروز: ${days || 30}\nحجم: ${quota || 'نامحدود'} GB`, { parse_mode: 'Markdown' });
});

bot.command('deluser', async (ctx) => {
  if (!isAdmin(ctx.from.id)) return;
  const id = ctx.message.text.split(/\s+/)[1];
  if (!id) return ctx.reply('استفاده: /deluser <uuid>');
  await Users.remove(id);
  await Activity.add('کاربر حذف شد (ربات)', id);
  ctx.reply('✅ حذف شد.');
});

bot.command('extend', async (ctx) => {
  if (!isAdmin(ctx.from.id)) return;
  const args = ctx.message.text.split(/\s+/).slice(1);
  if (args.length < 2) return ctx.reply('استفاده: /extend <uuid> <days>');
  const u = await Users.update(args[0], { extend_days: Number(args[1]) });
  if (!u) return ctx.reply('❌ کاربر یافت نشد.');
  ctx.reply(`✅ تمدید شد: ${u.name} (${args[1]} روز)`);
});

bot.command('quota', async (ctx) => {
  if (!isAdmin(ctx.from.id)) return;
  const args = ctx.message.text.split(/\s+/).slice(1);
  if (args.length < 2) return ctx.reply('استفاده: /quota <uuid> <GB>');
  const u = await Users.update(args[0], { quota: Number(args[1]) });
  if (!u) return ctx.reply('❌ کاربر یافت نشد.');
  ctx.reply(`✅ حجم تنظیم شد: ${u.name} = ${args[1]} GB`);
});

bot.command('stats', async (ctx) => {
  if (!isAdmin(ctx.from.id)) return;
  const us = await Users.list();
  const totals = await Usage.totals();
  let totalUp = 0, totalDn = 0, active = 0, expired = 0;
  for (const u of us) {
    const t = totals[u.id] || { up: 0, dn: 0 };
    totalUp += t.up; totalDn += t.dn;
    if (u.on && (!u.exp || u.exp > Date.now())) active++; else expired++;
  }
  await ctx.reply([
    `📊 آمار WOLF EMPIRE`,
    ``,
    `👥 کل کاربران: ${us.length}`,
    `✅ فعال: ${active}`,
    `❌ منقضی/غیرفعال: ${expired}`,
    `⬆️ کل آپلود: ${fmtBytes(totalUp)}`,
    `⬇️ کل دانلود: ${fmtBytes(totalDn)}`,
    `📦 کل ترافیک: ${fmtBytes(totalUp + totalDn)}`,
  ].join('\n'));
});

bot.command('broadcast', async (ctx) => {
  if (!isAdmin(ctx.from.id)) return;
  const msg = ctx.message.text.replace(/^\/broadcast\s*/, '');
  if (!msg) return ctx.reply('استفاده: /broadcast <message>');
  const us = await Users.list();
  let sent = 0;
  for (const u of us) {
    if (!u.tg_id) continue;
    try { await bot.telegram.sendMessage(u.tg_id, '📢 ' + msg); sent++; } catch {}
  }
  ctx.reply(`✅ به ${sent} کاربر ارسال شد.`);
});

bot.on('text', async (ctx) => {
  // referral start payload
  const m = ctx.message.text.match(/^\/start ref([0-9a-f]+)/i);
  if (m) {
    const referrerId = m[1].replace(/(.{8})(.{4})(.{4})(.{4})(.{12})/, '$1-$2-$3-$4-$5');
    const referrer = await Users.get(referrerId);
    if (referrer) {
      // create a new trial user for the referred
      const credits = Number(await Settings.get('referral_credit_days', '3'));
      const trialDays = Number(await Settings.get('plan_30d_quota', '3')) || 3;
      const u = await Users.create({ name: ctx.from.first_name || 'user', days: trialDays, quotaGB: 5, tg_id: ctx.from.id, referrer: referrerId });
      await Referrals.award(referrerId, u.id, credits);
      await ctx.reply(`🎁 شما با دعوت دوستتان اشتراک آزمایشی ${trialDays} روزه گرفتید!`);
      return;
    }
  }
});

module.exports = bot;
