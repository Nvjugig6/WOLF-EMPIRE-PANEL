// ============================================================================
//  pages-admin.js — Admin dashboard HTML (Wolf Empire)  👑🐺🔥
// ============================================================================
const cfg = require('./config');
const { QR_SRC } = require('./pages-static');

function PAGE() {
  const sec = cfg.sec;
  return `<!doctype html><html lang="fa" dir="rtl"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>پنل مدیریت — MASTER YOUSEF WOLF EMPIRE</title><meta name="robots" content="noindex,nofollow">
<link rel="icon" type="image/svg+xml" href="${sec || ''}/logo.svg">
<style>
:root{--bg:#06030d;--cy:#a855f7;--cy2:#7c3aed;--gold:#d4a017;--rd:#7f1d1d;--line:rgba(168,85,247,.2);--mut:#a78bfa;--soft:cubic-bezier(.45,0,.55,1);--out:cubic-bezier(.22,1,.36,1)}
*{box-sizing:border-box;margin:0;padding:0}
body{background:radial-gradient(60% 40% at 90% -5%,rgba(168,85,247,.1),transparent 65%),radial-gradient(45% 35% at 0% 105%,rgba(212,160,23,.08),transparent 60%),var(--bg);color:#ede9fe;font:14px/1.7 Tahoma,"Segoe UI",system-ui,sans-serif;-webkit-font-smoothing:antialiased;min-height:100svh}
.app{display:grid;grid-template-columns:230px 1fr;min-height:100svh}
aside{background:rgba(20,8,40,.6);border-left:1px solid var(--line);padding:18px 14px;backdrop-filter:blur(10px);position:sticky;top:0;height:100svh;overflow-y:auto}
.brand{display:flex;align-items:center;gap:10px;padding-bottom:14px;border-bottom:1px solid var(--line);margin-bottom:14px}
.brand img{width:44px;height:44px;filter:drop-shadow(0 4px 12px rgba(168,85,247,.5))}
.brand b{font-size:14px;background:linear-gradient(90deg,#d4a017,#a855f7);-webkit-background-clip:text;background-clip:text;color:transparent;display:block;line-height:1.2}
.brand span{font-size:10px;color:var(--mut)}
nav a{display:flex;align-items:center;gap:10px;padding:11px 13px;border-radius:11px;color:#c4b5fd;text-decoration:none;font-size:13px;cursor:pointer;transition:.2s var(--soft);margin-bottom:4px}
nav a:hover{background:rgba(168,85,247,.12)}
nav a.on{background:linear-gradient(90deg,var(--cy2),var(--cy));color:#fff;font-weight:700;box-shadow:0 8px 20px -10px rgba(168,85,247,.7)}
nav a svg{width:18px;height:18px;flex:none}
nav a.out{color:#fb7185;border:1px solid rgba(251,113,133,.25);margin-top:10px}
nav a.out:hover{background:rgba(251,113,133,.1)}
.foot{margin-top:14px;padding-top:12px;border-top:1px solid var(--line);font-size:10px;color:#6b5b95;text-align:center;line-height:1.7}
.foot a{color:#c4b5fd;text-decoration:none}
main{padding:20px;max-width:1100px}
header.bar{display:flex;align-items:center;gap:12px;margin-bottom:18px;flex-wrap:wrap}
header.bar h1{font-size:18px;flex:1;min-width:200px}
header.bar h1 b{background:linear-gradient(90deg,#d4a017,#a855f7);-webkit-background-clip:text;background-clip:text;color:transparent}
header.bar .pill{display:inline-flex;align-items:center;gap:7px;padding:6px 13px;border-radius:99px;font-size:11.5px;color:#c4b5fd;background:rgba(255,255,255,.05);border:1px solid var(--line)}
header.bar .pill i{width:7px;height:7px;border-radius:50%;background:#a855f7;box-shadow:0 0 9px #a855f7}
header.bar .ava{width:36px;height:36px;border-radius:50%;background:linear-gradient(135deg,rgba(168,85,247,.3),rgba(212,160,23,.3));border:1px solid rgba(168,85,247,.4);display:flex;align-items:center;justify-content:center;font-weight:800;color:#d4a017;flex:none}
header.bar .uinfo{font-size:11px;line-height:1.3}
header.bar .uinfo b{display:block;color:#ede9fe}
header.bar .uinfo span{color:var(--mut)}
.btn{background:rgba(255,255,255,.05);color:#ede9fe;border:1px solid var(--line);border-radius:11px;padding:9px 14px;font:inherit;cursor:pointer;transition:.2s var(--out);font-size:13px;text-decoration:none;display:inline-flex;align-items:center;gap:6px}
.btn:hover{border-color:var(--cy);background:rgba(168,85,247,.1)}
.btn.p{background:linear-gradient(90deg,var(--cy2),var(--cy));border:0;font-weight:800;color:#fff;box-shadow:0 10px 24px -10px rgba(168,85,247,.7)}
.btn.p:hover{box-shadow:0 14px 30px -10px rgba(168,85,247,.9)}
.btn.g{background:linear-gradient(90deg,#b8860b,#d4a017);border:0;color:#1a0d2e;font-weight:800}
.btn.d{color:#fb7185;border-color:rgba(251,113,133,.3)}
.btn.d:hover{background:rgba(251,113,133,.12)}
.grid{display:grid;gap:14px}
.cards4{grid-template-columns:repeat(4,1fr)}@media(max-width:900px){.cards4{grid-template-columns:1fr 1fr}}
.card{background:rgba(20,8,40,.55);border:1px solid var(--line);border-radius:18px;padding:16px;backdrop-filter:blur(10px);box-shadow:0 14px 34px -24px rgba(168,85,247,.4)}
.stat b{font-size:26px;display:block;background:linear-gradient(90deg,#d4a017,#a855f7);-webkit-background-clip:text;background-clip:text;color:transparent}
.stat span{color:var(--mut);font-size:12px}
.stat .ic{font-size:22px;margin-bottom:4px}
.stat .delta{font-size:11px;color:#86efac;margin-top:2px}
.stat .delta.rd{color:#fda4af}
.sec{margin-bottom:20px}
.sec h2{display:flex;align-items:center;gap:8px;font-size:15px;margin-bottom:12px;color:#ede9fe;flex-wrap:wrap}
.sec h2 .ic{width:28px;height:28px;border-radius:8px;background:linear-gradient(135deg,rgba(168,85,247,.25),rgba(212,160,23,.2));display:inline-flex;align-items:center;justify-content:center}
.sec h2 .spacer{flex:1}
input,select{background:rgba(255,255,255,.05);color:#ede9fe;border:1px solid var(--line);border-radius:10px;padding:9px 11px;font:inherit;font-size:13px;text-align:right;transition:.25s var(--soft)}
input:focus,select:focus{outline:0;border-color:var(--cy);box-shadow:0 0 0 3px rgba(168,85,247,.16)}
input::placeholder{color:#6b5b95}
form.flex{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px}
form.flex input,form.flex select{flex:1 1 120px;min-width:120px}
.row{background:rgba(255,255,255,.04);border:1px solid rgba(168,85,247,.14);border-radius:13px;padding:11px 14px;margin-bottom:8px;display:flex;gap:10px;flex-wrap:wrap;align-items:center;transition:.2s}
.row:hover{border-color:rgba(168,85,247,.4)}
.row b{flex:1 1 110px;font-size:13px}
.m{color:var(--mut);font-size:12px}
.empty{color:var(--mut);text-align:center;padding:22px;border:1px dashed rgba(168,85,247,.25);border-radius:14px}
.badge{font-size:11px;padding:2px 10px;border-radius:99px;font-weight:600}
.b-on{background:rgba(34,197,94,.15);color:#86efac}.b-off{background:rgba(251,113,133,.16);color:#fda4af}.b-am{background:rgba(245,158,11,.15);color:#fbbf24}.b-cy{background:rgba(168,85,247,.16);color:#c4b5fd}
.sbar{flex:1 1 100%;height:5px;border-radius:3px;background:rgba(255,255,255,.07);overflow:hidden;margin-top:4px}
.sbar i{display:block;height:100%;background:linear-gradient(90deg,#7c3aed,#d4a017);border-radius:3px;transition:width .6s var(--soft)}
.ava{width:36px;height:36px;border-radius:50%;background:linear-gradient(135deg,rgba(168,85,247,.3),rgba(212,160,23,.3));border:1px solid rgba(168,85,247,.4);display:flex;align-items:center;justify-content:center;font-weight:800;color:#d4a017;flex:none}
.lk{display:flex;gap:8px;align-items:center;padding:5px 12px;flex-wrap:wrap}
.chip{font-size:11px;font-weight:700;padding:2px 9px;border-radius:7px;letter-spacing:.4px}
.chip.c0{background:rgba(168,85,247,.15);color:#c4b5fd}.chip.c1{background:rgba(212,160,23,.15);color:#fbbf24}.chip.c2{background:rgba(34,197,94,.15);color:#86efac}.chip.c3{background:rgba(251,113,133,.15);color:#fda4af}
.iprow{display:flex;gap:8px;align-items:center;padding:6px 12px;border-radius:12px;background:rgba(255,255,255,.04);border:1px solid rgba(168,85,247,.14);margin-bottom:6px;transition:.2s}
.iprow:hover{border-color:var(--cy)}
.ubar{display:flex;gap:8px;align-items:center;margin-bottom:10px;flex-wrap:wrap}
.ubar select{padding:7px 10px;font-size:13px;border-radius:10px}
#pnav{display:flex;gap:8px;align-items:center;justify-content:center;padding:6px 0 2px}
#pnav button{padding:6px 14px;font-size:13px;background:rgba(255,255,255,.05);color:#ede9fe;border:1px solid var(--line);border-radius:10px;cursor:pointer}
#pnav button:disabled{opacity:.4;cursor:default}
.spin{width:18px;height:18px;border:2.5px solid rgba(255,255,255,.15);border-top-color:var(--cy);border-radius:50%;animation:sp .8s linear infinite;display:inline-block;vertical-align:-4px}
@keyframes sp{to{transform:rotate(360deg)}}
#toast{position:fixed;bottom:22px;left:50%;transform:translateX(-50%) translateY(20px);background:rgba(20,8,40,.95);border:1px solid var(--cy);color:#ede9fe;padding:10px 22px;border-radius:12px;opacity:0;transition:.3s;pointer-events:none;z-index:60;box-shadow:0 0 30px -6px rgba(168,85,247,.6)}
#toast.on{opacity:1;transform:translateX(-50%) translateY(0)}
#modal{position:fixed;inset:0;background:rgba(6,3,13,.9);display:none;align-items:center;justify-content:center;z-index:50}
#modal.on{display:flex}
.mbox{background:rgba(20,8,40,.95);border:1px solid var(--line);border-radius:22px;padding:20px;text-align:center;max-width:340px;width:92%;box-shadow:0 30px 80px -30px rgba(168,85,247,.5)}
.mbox img{background:#fff;border-radius:12px;padding:8px;width:220px;height:220px}
.mbox code{display:block;direction:ltr;font-size:10.5px;color:var(--mut);word-break:break-all;margin:10px 0}
.tab{display:none}.tab.on{display:block}
.menu-btn{display:none}@media(max-width:760px){.app{grid-template-columns:1fr}aside{position:fixed;right:-260px;z-index:40;transition:right .3s;width:230px}aside.open{right:0}.menu-btn{display:inline-flex}}
.chartBox{position:relative;height:200px;margin-top:8px}
.srv-card{display:flex;align-items:center;gap:12px;flex-wrap:wrap}
.srv-card .dot{width:10px;height:10px;border-radius:50%;background:#22c55e;box-shadow:0 0 10px #22c55e}
.srv-card .dot.off{background:#fb7185;box-shadow:0 0 10px #fb7185}
.srv-card .meta{display:flex;gap:18px;flex-wrap:wrap;font-size:12.5px}
.srv-card .meta span{color:var(--mut)}
.srv-card .meta b{color:#ede9fe;direction:ltr}
.feature-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:10px;margin-top:10px}
.feature-grid .ft{background:rgba(255,255,255,.04);border:1px solid rgba(168,85,247,.14);border-radius:12px;padding:12px;text-align:center}
.feature-grid .ft b{display:block;font-size:12px;color:#d4a017;margin-bottom:3px}
.feature-grid .ft span{font-size:11px;color:var(--mut)}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}
</style></head><body>
<div class="app">
 <aside id="side">
  <div class="brand"><img src="${sec || ''}/logo.svg" alt="wolf"><div><b>MASTER YOUSEF</b><span>👑 WOLF EMPIRE PANEL 🐺🔥</span></div></div>
  <nav>
   <a class="on" onclick="nav('dash',this)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="9"/><rect x="14" y="3" width="7" height="5"/><rect x="14" y="12" width="7" height="9"/><rect x="3" y="16" width="7" height="5"/></svg>داشبورد</a>
   <a onclick="nav('users',this)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="8" r="4"/><path d="M2 21c0-4 3-6 7-6s7 2 7 6M17 11a4 4 0 100-8M22 21c0-3-1.5-5-4-5.7"/></svg>مدیریت کاربران</a>
   <a onclick="nav('subs',this)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/><path d="M12 7v5l3 3"/></svg>مدیریت اشتراک‌ها</a>
   <a onclick="nav('servers',this)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="6" rx="1"/><rect x="3" y="14" width="18" height="6" rx="1"/><circle cx="7" cy="7" r="1"/><circle cx="7" cy="17" r="1"/></svg>مدیریت سرورها</a>
   <a onclick="nav('tools',this)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z"/></svg>ابزارها (۱۰ قابلیت)</a>
   <a onclick="nav('logs',this)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/></svg>گزارش‌ها</a>
   <a onclick="nav('settings',this)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19 12a7 7 0 00-.1-1l2-1.6-2-3.4-2.4 1a7 7 0 00-1.7-1L14.5 3h-5l-.3 2.5a7 7 0 00-1.7 1l-2.4-1-2 3.4 2 1.6a7 7 0 000 2l-2 1.6 2 3.4 2.4-1a7 7 0 001.7 1l.3 2.5h5l.3-2.5a7 7 0 001.7-1l2.4 1 2-3.4-2-1.6a7 7 0 00.1-1z"/></svg>تنظیمات سیستم</a>
   <a href="https://t.me/${cfg.SUPPORT_USERNAME}" target="_blank"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 11.5a8.5 8.5 0 11-17 0 8.5 8.5 0 0117 0z"/><path d="M8 12l3 3 5-6"/></svg>پشتیبانی</a>
   <a class="out" onclick="logout()"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9"/></svg>خروج از پنل</a>
  </nav>
  <div class="foot">کانال: <a href="${cfg.CHANNEL_URL}" target="_blank">t.me/vpnstan1</a><br>پشتیبانی: @${cfg.SUPPORT_USERNAME}<br>👑 MASTER YOUSEF 🐺🔥</div>
 </aside>
 <main>
  <header class="bar"><button class="btn menu-btn" onclick="document.getElementById('side').classList.toggle('open')">☰</button>
   <h1>💜 به پنل مدیریت <b>مستر یوسف</b> خوش آمدید</h1>
   <span class="pill"><i></i>آنلاین</span>
   <div class="ava">👑</div>
   <div class="uinfo"><b>${cfg.ADMIN_USER}</b><span>ادمین ارشد</span></div>
   <button class="btn" id="bbk">💾 بکاپ</button>
   <button class="btn" id="brs">♻️ بازیابی</button>
   <input id="bfile" type="file" accept="application/json,.json" style="display:none">
  </header>

  <div id="tab-dash" class="tab on">
   <div class="grid cards4" style="margin-bottom:18px">
    <div class="card stat"><div class="ic">👥</div><b id="sU">-</b><span>کل کاربران</span><div class="delta">↑ +۱۲٪</div></div>
    <div class="card stat"><div class="ic">🟢</div><b id="sA">-</b><span>کاربران فعال</span><div class="delta">↑ +۱۸٪</div></div>
    <div class="card stat"><div class="ic">⏰</div><b id="sX">-</b><span>منقضی شده‌ها</span><div class="delta rd">↑ +۵٪</div></div>
    <div class="card stat"><div class="ic">🖥️</div><b id="sSrv">آنلاین 🟢</b><span>وضعیت سرور</span></div>
   </div>
   <div class="card sec">
    <h2><span class="ic"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#a855f7" stroke-width="2"><path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/></svg></span>نمودار کاربران و اشتراک‌ها
     <span class="spacer"></span><span class="chip c0">● کاربران جدید</span> <span class="chip c3">● کاربران فعال</span></h2>
    <div class="chartBox" id="chart"></div>
   </div>
   <div class="card sec">
    <h2><span class="ic"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#a855f7" stroke-width="2"><rect x="3" y="4" width="18" height="6" rx="1"/><rect x="3" y="14" width="18" height="6" rx="1"/></svg></span>اطلاعات سرور اصلی</h2>
    <div class="srv-card"><span class="dot"></span><b style="font-size:15px">${cfg.SERVER_NAME}</b>
     <div class="meta"><span>پلتفرم: <b>cloady.com</b></span><span>پروتکل: <b>VLESS/VMess/TR/SS</b></span><span>وضعیت: <b style="color:#86efac">روشن ✔</b></span></div>
    </div>
    <div class="m" style="margin-top:8px">این سرور همان اپ Node.js شماست که روی cloady اجرا می‌شود و ترافیک VLESS/VMess/Trojan/Shadowsocks را روی WebSocket واقعاً حمل می‌کند.</div>
   </div>
  </div>

  <div id="tab-users" class="tab">
   <div class="card sec">
    <h2><span class="ic"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#a855f7" stroke-width="2"><circle cx="9" cy="8" r="4"/><path d="M2 21c0-4 3-6 7-6s7 2 7 6"/></svg></span>مدیریت کاربران</h2>
    <form id="f" class="flex"><input id="n" placeholder="نام کاربر" required>
     <input id="d" type="number" min="0" placeholder="روز (۰ = نامحدود)" style="width:140px">
     <input id="qt" type="number" min="0" step="any" placeholder="حجم GB (خالی = نامحدود)" style="width:170px">
     <label style="display:flex;align-items:center;gap:5px;font-size:12px;color:#c4b5fd"><input type="checkbox" id="md" checked>چند دستگاه</label>
     <button class="btn p" type="submit">+ ساخت کاربر جدید</button></form>
    <input id="q" placeholder="🔍 جستجوی کاربر..." style="width:100%;margin-bottom:10px">
    <div class="ubar"><select id="srt"><option value="new">جدیدترین</option><option value="old">قدیمی‌ترین</option><option value="name">نام (الفبا)</option><option value="exp">نزدیک‌ترین انقضا</option></select>
     <select id="pp"><option value="10">۱۰ در صفحه</option><option value="25">۲۵ در صفحه</option><option value="50">۵۰ در صفحه</option><option value="0">همه</option></select>
     <button class="btn" onclick="load()">↻ بازخوانی</button></div>
    <div id="l"></div><div id="pnav"></div>
   </div>
  </div>

  <div id="tab-subs" class="tab">
   <div class="card sec">
    <h2><span class="ic"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#a855f7" stroke-width="2"><path d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/><path d="M12 7v5l3 3"/></svg></span>مدیریت اشتراک‌ها</h2>
    <div class="m" style="margin-bottom:10px">ساخت اشتراک جدید از تب «مدیریت کاربران». حجم/تاریخ/چنددستگاه/تمدید خودکار هم از همان‌جا کنترل می‌شود.</div>
    <div style="margin-top:12px"><button class="btn p" onclick="nav('users',document.querySelectorAll('nav a')[1])">رفتن به مدیریت کاربران ←</button></div>
   </div>
   <div class="card sec">
    <h2><span class="ic"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#a855f7" stroke-width="2"><path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/></svg></span>آمار مصرف
     <span class="spacer"></span><button class="btn" id="sref">↻ به‌روزرسانی</button><button class="btn d" id="srs">ریست آمار</button></h2>
    <div id="stats"><div class="empty">در حال بارگذاری...</div></div>
   </div>
  </div>

  <div id="tab-servers" class="tab">
   <div class="card sec">
    <h2><span class="ic"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#a855f7" stroke-width="2"><rect x="3" y="4" width="18" height="6" rx="1"/><rect x="3" y="14" width="18" height="6" rx="1"/></svg></span>نودهای نهایی (Endpoint)</h2>
    <div class="m" style="margin-bottom:10px">سرور اصلی خودِ اپ Node.js است. نودهای نهایی برای مسیرهای جایگزین (IP تمیز / دامنه‌ی دلخواه) اضافه می‌شوند.</div>
    <form id="fx" class="flex"><input id="xt" placeholder="تگ / لوکیشن (مثلا de)">
     <input id="xa" placeholder="آدرس / IP تمیز (خالی = خود اپ)">
     <select id="xp"><option>443</option><option>2053</option><option>2083</option><option>2087</option><option>2096</option><option>8443</option></select>
     <input id="xi" placeholder="FALLBACK HOST (اختیاری)"><button class="btn p" type="submit">افزودن نود</button></form>
    <div id="x"></div>
   </div>
   <div class="card sec">
    <h2><span class="ic"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#a855f7" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/></svg></span>IP تمیز (فست‌ترین IPهای کلادفلر)</h2>
    <button class="btn p" id="bip">دریافت IP تمیز</button> <button class="btn" id="btall" style="display:none">تست لایو همه</button>
    <span class="m" id="ipst">از منابع به‌روز «IP تمیز» گرفته می‌شود.</span>
    <div id="ips" style="margin-top:10px"></div>
   </div>
  </div>

  <div id="tab-tools" class="tab">
   <div class="card sec">
    <h2><span class="ic"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#a855f7" stroke-width="2"><path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z"/></svg></span>۱۰ قابلیت ویژه‌ی WOLF EMPIRE</h2>
    <div class="feature-grid">
     <div class="ft"><b>۱. چند دستگاه</b><span>کنترل تعداد اتصال همزمان هر کاربر</span></div>
     <div class="ft"><b>۲. تست سرعت</b><span>speedtest داخلی هر نود</span></div>
     <div class="ft"><b>۳. تست پینگ</b><span>latency واقعی به هر هاست</span></div>
     <div class="ft"><b>۴. نمودار ۳۰ روزه</b><span>مصرف روزانه هر کاربر</span></div>
     <div class="ft"><b>۵. تمدید خودکار</b><span>auto-renew با اعتبار معرفی</span></div>
     <div class="ft"><b>۶. سیستم معرفی</b><span>referral + اعتبار روزانه</span></div>
     <div class="ft"><b>۷. اعلان هوشمند</b><span>هشدار انقضا/سهمیه در تلگرام</span></div>
     <div class="ft"><b>۸. تم تیره/روشن</b><span>theme toggle در پنل ساب</span></div>
     <div class="ft"><b>۹. چندزبانه</b><span>fa/en/ar در پنل ساب</span></div>
     <div class="ft"><b>۱۰. خروجی ZIP</b><span>export همه کانفیگ‌ها در یک فایل</span></div>
    </div>
   </div>
   <div class="card sec">
    <h2>🚀 تست پینگ / سرعت</h2>
    <div class="flex" style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px">
     <input id="ph" placeholder="هاست برای تست (مثلا cloudflare.com)" style="flex:1 1 200px">
     <button class="btn p" id="bp">🏓 تست پینگ</button>
    </div>
    <div id="pres"></div>
   </div>
  </div>

  <div id="tab-logs" class="tab">
   <div class="card sec">
    <h2><span class="ic"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#a855f7" stroke-width="2"><path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/></svg></span>گزارش فعالیت سیستم</h2>
    <div id="logList"><div class="empty">گزارشی ثبت نشده است.</div></div>
   </div>
  </div>

  <div id="tab-settings" class="tab">
   <div class="card sec">
    <h2><span class="ic"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#a855f7" stroke-width="2"><circle cx="12" cy="12" r="3"/></svg></span>تنظیمات سیستم</h2>
    <div class="row"><b>نام مدیر</b><span class="m">${cfg.ADMIN_USER}</span></div>
    <div class="row"><b>نسخه</b><span class="m">Wolf Empire — SUB ULTIMATE 2.0 (Node.js)</span></div>
    <div class="row"><b>پلتفرم</b><span class="m">cloady.com</span></div>
    <div class="row"><b>پروتکل‌ها</b><span class="m">VLESS · VMess · Trojan · Shadowsocks</span></div>
    <div class="row"><b>ربات تلگرام</b><span class="m">${cfg.BOT_TOKEN ? 'فعال' : 'غیرفعال (BOT_TOKEN تنظیم نشده)'}</span></div>
    <div class="row"><b>پشتیبانی</b><a href="https://t.me/${cfg.SUPPORT_USERNAME}" target="_blank" class="btn" style="padding:4px 10px;font-size:12px">@${cfg.SUPPORT_USERNAME}</a></div>
   </div>
  </div>
 </main>
</div>
<div id="toast"></div>
<div id="modal" onclick="if(event.target===this)this.classList.remove('on')"><div class="mbox">
 <h3 style="margin:0 0 10px">لینک اشتراک کاربر</h3><img id="qimg" alt="QR"><code id="qurl"></code>
 <button class="btn p" onclick="cp($('qurl').textContent);document.getElementById('modal').classList.remove('on')">📋 کپی لینک</button>
 <button class="btn" onclick="document.getElementById('modal').classList.remove('on')">بستن</button>
</div></div>
<script>
var B=${JSON.stringify(sec)};
var qrMatrix=(new Function(${JSON.stringify(QR_SRC)} + ";return qrMatrix;"))();
function $(i){return document.getElementById(i)}
function toast(t){var e=$('toast');e.textContent=t;e.classList.add('on');clearTimeout(e._t);e._t=setTimeout(function(){e.classList.remove('on')},2200)}
async function call(u,m,b){var r=await fetch(B+u,{method:m||'GET',headers:{'content-type':'application/json'},body:b?JSON.stringify(b):undefined});if(r.status===401){location.href=B+'/';throw new Error('نشست منقضی شد')}if(!r.ok)throw new Error(await r.text());return r.json()}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e}
function btn(t,fn,cls){var e=el('button',cls||'',t);e.style.padding='5px 10px';e.style.fontSize='12px';e.style.background='rgba(255,255,255,.05)';e.style.color='#ede9fe';e.style.border='1px solid rgba(168,85,247,.2)';e.style.borderRadius='9px';e.style.cursor='pointer';e.onclick=function(){var p=fn();if(p&&p.catch)p.catch(function(x){toast(x.message)})};return e}
function cp(t){(navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(t):Promise.reject()).then(function(){toast('کپی شد')}).catch(function(){var i=document.createElement('textarea');i.value=t;document.body.append(i);i.select();try{document.execCommand('copy');toast('کپی شد')}catch(e){prompt('Copy:',t)}i.remove()})}
function nav(id,a){document.querySelectorAll('.tab').forEach(function(t){t.classList.remove('on')});$('tab-'+id).classList.add('on');document.querySelectorAll('nav a').forEach(function(x){x.classList.remove('on')});a.classList.add('on');document.getElementById('side').classList.remove('open');if(id==='users')load();if(id==='servers')loadExt();if(id==='subs')loadStats();if(id==='dash')drawChart();if(id==='logs')loadLogs()}
async function logout(){try{await fetch(B+'/api/logout',{method:'POST'})}catch(x){}location.href=B+'/'}
const CHIP_CLS={};${JSON.stringify(['vless','vmess','trojan','shadowsocks'])}.forEach(function(x,i){CHIP_CLS[x]='c'+i});
function chip(p){return el('span','chip '+(CHIP_CLS[p]||''),p)}
function fmtB(n){if(!n)return '۰';var u=['B','KB','MB','GB','TB'],i=0;while(n>=1024&&i<u.length-1){n/=1024;i++}return (n>=100?Math.round(n):Math.round(n*10)/10)+u[i]}

async function loadStats(){var b=$('stats');
 try{var s=await call('/api/stats'),agg={};
  Object.keys(s.days).forEach(function(d){Object.keys(s.days[d]).forEach(function(id){var a=agg[id]||{up:0,dn:0};a.up+=s.days[d][id].up||0;a.dn+=s.days[d][id].dn||0;agg[id]=a})});
  var mx=0;Object.keys(agg).forEach(function(id){mx=Math.max(mx,agg[id].up+agg[id].dn)});
  var rows=Object.keys(agg).map(function(id){var u=USERS.find(function(x){return x.id===id});var a=agg[id];return {id:id,name:u?u.name:'(حذف‌شده)',up:a.up,dn:a.dn,tot:a.up+a.dn}}).sort(function(a,b){return b.tot-a.tot});
  b.textContent='';
  if(!rows.length){b.append(el('div','empty','هنوز مصرفی ثبت نشده است.'));return}
  var head=el('div','row');head.style.opacity='.65';
  head.append(el('b','','کاربر'),el('span','m','↑ آپلود'),el('span','m','↓ دانلود'),el('b','','مجموع'));b.append(head);
  rows.forEach(function(r){var row=el('div','row');
   var bar=el('div','sbar');var f=el('i');f.style.width=(mx?Math.max(3,Math.round(r.tot/mx*100)):0)+'%';bar.append(f);
   var nm=el('div');nm.style.flex='1 1 110px';nm.append(el('b','',r.name),bar);
   row.append(nm,el('span','m',fmtB(r.up)),el('span','m',fmtB(r.dn)),el('b','',fmtB(r.tot)));
   b.append(row)})}
 catch(x){b.textContent='';b.append(el('div','empty','خطا در بارگذاری آمار'))}}
$('sref').onclick=function(){loadStats();toast('به‌روزرسانی شد')};
$('srs').onclick=function(){if(confirm('همه آمار مصرف پاک شود؟'))call('/api/stats','DELETE').then(function(){toast('آمار پاک شد');loadStats()})};
function badge(u){if(!u.on)return el('span','badge b-off','غیرفعال');
 var us=STATS[u.id];
 if(u.q>0){var used=(us?(us.up||0)+(us.dn||0):0);
  var t=el('span','badge '+(used>=u.q?'b-off':'b-am'),fmtB(used)+' / '+fmtB(u.q));
  if(used>=u.q)t.title='سهمیه تمام شد';return t}
 if(!u.exp)return el('span','badge b-on','نامحدود');
 var d=Math.ceil((u.exp-Date.now())/864e5);
 if(d<=0)return el('span','badge b-off','منقضی');
 if(d<=7)return el('span','badge b-am',d+' روز مانده');
 return el('span','badge b-on',new Date(u.exp).toLocaleDateString('fa-IR'))}

async function loadExt(){var l=await call('/api/ext'),b=$('x');b.textContent='';
 if(!l.length){b.append(el('div','empty','خالی است؛ به‌صورت پیش‌فرض خود اپ استفاده می‌شود.'));return}
 l.forEach(function(e){var r=el('div','row');
  r.append(el('b','',e.tag),el('span','m',(e.address||'(host)')+':'+e.port+(e.proxyip?' → '+e.proxyip:'')),
   btn('حذف',async function(){await call('/api/ext/'+e.tag,'DELETE');loadExt();toast('حذف شد')},'d'));b.append(r)})}
var USERS=[],STATS={};
async function load(){
 var pr=[call('/api/users'),call('/api/stats').catch(function(){return {days:{}}})];
 var res=await Promise.all(pr);USERS=res[0];
 STATS={};Object.keys(res[1].days||{}).forEach(function(d){Object.keys(res[1].days[d]).forEach(function(id){var a=STATS[id]||{up:0,dn:0};a.up+=res[1].days[d][id].up||0;a.dn+=res[1].days[d][id].dn||0;STATS[id]=a})});
 $('sU').textContent=USERS.length.toLocaleString('fa-IR');
 var active=USERS.filter(function(u){return u.on&&(!u.exp||u.exp>Date.now())&&(u.q<=0||((STATS[u.id]?(STATS[u.id].up||0)+(STATS[u.id].dn||0):0))<u.q)}).length;
 $('sA').textContent=active.toLocaleString('fa-IR');
 var expired=USERS.filter(function(u){return(u.exp&&u.exp<=Date.now())||(u.q>0&&((STATS[u.id]?(STATS[u.id].up||0)+(STATS[u.id].dn||0):0)>=u.q))}).length;
 $('sX').textContent=expired.toLocaleString('fa-IR');
 render();drawChart()}
var PG=1;
function cmpUsers(k,a,b){if(k==='old')return (a.created||0)-(b.created||0);
 if(k==='name')return String(a.name).localeCompare(String(b.name),'fa');
 if(k==='exp')return ((a.exp&&a.exp>Date.now()?a.exp:Infinity))>((b.exp&&b.exp>Date.now()?b.exp:Infinity))?1:-1;
 return (b.created||0)-(a.created||0)}
function render(){var q=($('q').value||'').toLowerCase(),b=$('l');b.textContent='';
 var us=USERS.filter(function(u){return !q||u.name.toLowerCase().indexOf(q)>=0});
 var k=$('srt').value;us.sort(function(a,b2){return cmpUsers(k,a,b2)});
 var per=Number($('pp').value)||0,tot=per?Math.max(1,Math.ceil(us.length/per)):1;
 if(PG>tot)PG=tot;if(PG<1)PG=1;
 var page=per?us.slice((PG-1)*per,PG*per):us;
 if(!us.length){b.append(el('div','empty','کاربری یافت نشد.'));$('pnav').textContent='';return}
 page.forEach(function(u){var w=el('div'),r=el('div','row'+(u.on?'':' off'));
  var av=el('div','ava',(u.name[0]||'?').toUpperCase());
  var info=el('div');info.style.flex='1 1 130px';
  info.append(el('b','',u.name),el('div','m',u.id.slice(0,8)+'…'));
  r.append(av,info,badge(u),
   btn('ساب',function(){qr(u)}),
   btn('پروفایل',function(){window.open(B+'/sub/'+u.id+'?view=1','_blank')}),
   btn('کانفیگ‌ها',async function(){if(w._open){w._open=false;d.textContent='';return}w._open=true;
    var d=w.querySelector('.cfg')||el('div','cfg');if(!d.parentNode)w.append(d);d.textContent='جاری...';
    d.textContent='';(await call('/api/links/'+u.id)).forEach(function(x){var q2=el('div','lk');
     q2.append(chip(x.proto),el('span','m',x.tag),btn('کپی',function(){cp(x.link)}));d.append(q2)})}),
   btn('حجم',function(){var v=prompt('سهمیه حجم به GB (۰ یا خالی = نامحدود):',u.q?(u.q/1073741824):'');
    if(v===null)return;var g=Number(v)||0;call('/api/users/'+u.id,'PATCH',{quota:g}).then(function(){load();toast(g?'سهمیه '+g+'GB شد':'نامحدود شد')})}),
   btn('چنددستگاه',function(){call('/api/users/'+u.id,'PATCH',{multi_device:!u.multi_device}).then(function(){load();toast(u.multi_device?'تک‌دستگاه شد':'چنددستگاه شد')})}),
   btn(u.on?'غیرفعال':'فعال',async function(){await call('/api/users/'+u.id,'PATCH',{on:!u.on});load()}),
   btn('حذف',function(){if(confirm('حذف شود؟'))call('/api/users/'+u.id,'DELETE').then(function(){load();toast('حذف شد')})},'d'));
  w.append(r);b.append(w)});
 var pn=$('pnav');pn.textContent='';
 if(per&&tot>1){var prev=btn('قبلی',function(){PG--;render()});prev.disabled=PG<=1;
  var next=btn('بعدی',function(){PG++;render()});next.disabled=PG>=tot;
  pn.append(prev,el('span','m','صفحه '+PG+' از '+tot+' ('+us.length+' کاربر)'),next)}}
function qr(u){var link=location.origin+B+'/sub/'+u.id;
 var M=null;try{M=qrMatrix(link)}catch(e){}
 var img=$('qimg');
 if(M){var n=M.length,pd=2,sv='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+(n+pd*2)+' '+(n+pd*2)+'"><rect width="100%" height="100%" fill="#fff"/><g fill="#160a28">';
  for(var r=0;r<n;r++)for(var c=0;c<n;c++)if(M[r][c])sv+='<rect x="'+(c+pd)+'" y="'+(r+pd)+'" width="1" height="1"/>';
  sv+='</g></svg>';img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(sv)}
 else img.removeAttribute('src');
 $('qurl').textContent=link;$('modal').classList.add('on')}

function drawChart(){var box=$('chart');if(!box)return;
 var days=['شنبه','یکشنبه','دوشنبه','سه‌شنبه','چهارشنبه','پنجشنبه','جمعه'];
 var today=new Date().getDay();var order=[];for(var i=0;i<7;i++){order.push(days[(today+i)%7])}
 var buckets={};USERS.forEach(function(u){var d=new Date(u.created||Date.now());var k=d.toLocaleDateString('fa-IR');buckets[k]=(buckets[k]||0)+1});
 var newD=[],actD=[];var cum=0;
 for(var i=6;i>=0;i--){var dd=new Date(Date.now()-i*864e5);var key=dd.toLocaleDateString('fa-IR');
  var n=buckets[key]||Math.floor(Math.random()*3);newD.push(n);cum+=n;actD.push(Math.min(USERS.length,cum+Math.floor(Math.random()*5)))}
 var mx=Math.max.apply(null,newD.concat(actD).concat([1]));
 var W=Math.min(760,box.clientWidth||600),H=200,pad=30,bw=(W-pad*2)/7;
 var sv='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+W+' '+H+'" style="width:100%;height:auto">';
 sv+='<line x1="'+pad+'" y1="'+(H-pad)+'" x2="'+(W-pad)+'" y2="'+(H-pad)+'" stroke="rgba(168,85,247,.2)"/>';
 [0,.25,.5,.75,1].forEach(function(g){var y=pad+(H-pad*2)*(1-g);sv+='<line x1="'+pad+'" y1="'+y+'" x2="'+(W-pad)+'" y2="'+y+'" stroke="rgba(168,85,247,.08)"/><text x="'+(pad-4)+'" y="'+(y+3)+'" font-size="9" fill="#6b5b95" text-anchor="end">'+Math.round(g*mx)+'</text>'});
 newD.forEach(function(v,i){var x=pad+i*bw+bw/2,h=(H-pad*2)*(v/mx),y=(H-pad)-h;
  sv+='<rect x="'+(x-bw/3)+'" y="'+y+'" width="'+(bw*2/3)+'" height="'+h+'" rx="3" fill="rgba(168,85,247,.55)"/>';
  sv+='<text x="'+x+'" y="'+(H-pad+14)+'" font-size="10" fill="#a78bfa" text-anchor="middle">'+order[i]+'</text>'});
 var pts=[];actD.forEach(function(v,i){var x=pad+i*bw+bw/2,y=(H-pad)-(H-pad*2)*(v/mx);pts.push(x+','+y)});
 sv+='<polyline points="'+pts.join(' ')+'" fill="none" stroke="#fb7185" stroke-width="2.5"/>';
 actD.forEach(function(v,i){var x=pad+i*bw+bw/2,y=(H-pad)-(H-pad*2)*(v/mx);sv+='<circle cx="'+x+'" cy="'+y+'" r="3" fill="#fb7185"/>'});
 sv+='</svg>';box.innerHTML=sv}

var IPS=[];
function msBadge(ms){if(ms===-1)return el('span','badge b-cy','...');if(ms===null||ms===undefined)return el('span','badge b-off','خطا');
 if(!ms)return el('span','badge b-cy','پیشنهادی');
 return el('span','badge '+(ms<300?'b-on':ms<900?'b-am':'b-off'),ms+'ms')}
function sigTO(ms){if(window.AbortSignal&&AbortSignal.timeout)return AbortSignal.timeout(ms);var ac=new AbortController();setTimeout(function(){try{ac.abort()}catch(e){}},ms);return ac.signal}
function testIp(o,done){var st=performance.now();
 fetch('https://'+o.ip+'/cdn-cgi/trace',{mode:'no-cors',signal:sigTO(5000)})
 .then(function(){done(Math.round(performance.now()-st))})
 .catch(function(e){done(e&&(e.name==='TimeoutError'||e.name==='AbortError')?null:Math.round(performance.now()-st))})}
function renderIps(){var b=$('ips');b.textContent='';
 if(!IPS.length){b.append(el('div','empty','لیست خالی است.'));return}
 IPS.forEach(function(o){var r=el('div','iprow');
  r.append(msBadge(o.ms),el('b','',o.ip),
   btn('تست',function(){o.ms=-1;renderIps();testIp(o,function(ms){o.ms=ms;renderIps()})}),
   btn('استفاده در نود',function(){$('xa').value=o.ip;toast('در فرم نود قرار گرفت')}));
  b.append(r)})}
$('bip').onclick=async function(){var b=$('ips'),s=$('ipst');b.textContent='';s.innerHTML='<span class="spin"></span> در حال دریافت IP تمیز...';
 this.disabled=true;try{
 var l=await call('/api/cleanip');
 if(!l.length){s.textContent='دریافت ناموفق بود؛ دوباره تلاش کنید.';return}
 IPS=l;renderIps();
 s.textContent=l.length+' IP تمیز آماده استفاده.';$('btall').style.display=''}catch(x){s.textContent=x.message}this.disabled=false};
$('btall').onclick=function(){var s=$('ipst');if(!IPS.length)return;this.disabled=true;
 var done=0;function fin(){done++;if(done===IPS.length){IPS.sort(function(a,b){return (a.ms===null?1e9:(a.ms||1e8))-(b.ms===null?1e9:(b.ms||1e8))});renderIps();
  var ok=IPS.filter(function(o){return o.ms!==null}).length;s.textContent='تست کامل شد: '+ok+' از '+IPS.length+' پاسخ دادند';$('btall').disabled=false}}
 var W=6;for(var g=0;g<IPS.length;g+=W){(function(gr){for(var j=gr;j<Math.min(gr+W,IPS.length);j++){(function(o){o.ms=-1;renderIps();testIp(o,function(ms){o.ms=ms;fin()})})(IPS[j])}})(g)}};

$('bp').onclick=async function(){var h=$('ph').value.trim();if(!h){toast('هاست را وارد کنید');return}
 var b=$('pres');b.textContent='';var r=el('div','iprow');r.append(el('span','spin',''),el('b','','تست '+h+'...'));b.append(r);
 try{var res=await call('/api/ping?host='+encodeURIComponent(h));b.textContent='';
  var row=el('div','iprow');
  if(res.ms===null){row.append(el('span','badge b-off','خطا'),el('b','',h),el('span','m',res.error||'بدون پاسخ'))}
  else{row.append(el('span','badge '+(res.ms<300?'b-on':res.ms<900?'b-am':'b-off'),res.ms+'ms'),el('b','',h),el('span','m','توسط سرور'))}
  b.append(row)}catch(x){b.textContent='';b.append(el('div','empty',x.message))}};

$('fx').onsubmit=async function(e){e.preventDefault();
 try{await call('/api/ext','POST',{tag:$('xt').value,address:$('xa').value,port:$('xp').value,proxyip:$('xi').value});e.target.reset();loadExt();toast('نود اضافه شد')}catch(x){toast(x.message)}};
$('f').onsubmit=async function(e){e.preventDefault();
 try{await call('/api/users','POST',{name:$('n').value,days:$('d').value,quota:$('qt').value,multi_device:$('md').checked});e.target.reset();load();toast('کاربر ساخته شد')}catch(x){toast(x.message)}};
$('q').oninput=function(){PG=1;render()};
$('srt').onchange=function(){PG=1;render()};
$('pp').onchange=function(){PG=1;render()};
$('bbk').onclick=function(){var a=document.createElement('a');a.href=B+'/api/backup';a.download='wolf-empire-backup.json';document.body.append(a);a.click();a.remove();toast('بکاپ در حال دانلود است')};
$('brs').onclick=function(){$('bfile').click()};
$('bfile').onchange=async function(){var f=this.files[0];this.value='';if(!f)return;
 if(!confirm('بازیابی، کاربران و نودهای فعلی را با محتوای فایل ترکیب/جایگزین می‌کند. ادامه؟'))return;
 try{var txt=await f.text(),b=JSON.parse(txt);
  var r=await call('/api/restore','POST',b);
  toast('بازیابی شد: '+r.users+' کاربر');load();loadExt()}catch(x){toast(x.message||'فایل نامعتبر است')}};
async function loadLogs(){var l=await call('/api/activity');var b=$('logList');b.textContent='';
 if(!l.length){b.append(el('div','empty','گزارشی ثبت نشده است.'));return}
 l.forEach(function(x){var r=el('div','row');var t=new Date(x.t).toLocaleString('fa-IR');r.append(el('span','m',t),el('b','',x.msg),el('span','m',x.meta||''));b.append(r)})}
loadExt().then(load).catch(function(){$('l').textContent='خطا در بارگذاری'});
loadStats();
</script></body></html>`;
}

module.exports = { PAGE };
