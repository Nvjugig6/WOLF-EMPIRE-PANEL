// ============================================================================
//  pages.js — HTML pages for WOLF EMPIRE  👑🐺🔥
//  Adapted from the Cloudflare Worker UI to work with the Node.js API.
// ============================================================================
const cfg = require('./config');
const { QR_SRC, LOGO_SVG } = require('./pages-static');

const COVER_PAGE = `<!doctype html><html lang="fa" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>MASTER YOUSEF — WOLF EMPIRE</title><meta name="robots" content="noindex,nofollow">
<link rel="icon" type="image/svg+xml" href="${cfg.sec || ''}/logo.svg">
<style>
:root{--bg:#06030d;--cy:#a855f7;--cy2:#7c3aed;--gold:#d4a017;--soft:cubic-bezier(.45,0,.55,1);--out:cubic-bezier(.22,1,.36,1)}
*{box-sizing:border-box;margin:0;padding:0}
body{min-height:100svh;background:radial-gradient(60% 50% at 12% -5%,rgba(124,58,237,.22),transparent 70%),radial-gradient(55% 45% at 92% 105%,rgba(212,160,23,.14),transparent 70%),var(--bg);color:#ede9fe;font:15px/1.7 Tahoma,"Segoe UI",system-ui,sans-serif;overflow-x:hidden}
.orb{position:fixed;border-radius:50%;pointer-events:none;z-index:0;will-change:transform}
.o1{width:48vmax;height:48vmax;left:-16vmax;bottom:-22vmax;background:radial-gradient(circle,rgba(168,85,247,.38),transparent 68%);animation:dr1 38s var(--soft) infinite}
.o2{width:36vmax;height:36vmax;right:-12vmax;top:-16vmax;background:radial-gradient(circle,rgba(212,160,23,.18),transparent 66%);animation:dr2 44s var(--soft) infinite}
@keyframes dr1{0%,100%{transform:translate3d(0,0,0) scale(1)}50%{transform:translate3d(5vmax,-4vmax,0) scale(1.1)}}
@keyframes dr2{0%,100%{transform:translate3d(0,0,0) scale(1)}50%{transform:translate3d(-4vmax,5vmax,0) scale(1.1)}}
#net{position:fixed;inset:0;width:100%;height:100%;z-index:0;pointer-events:none}
.hdr{position:relative;z-index:3;display:flex;align-items:center;gap:14px;padding:18px 24px;max-width:1100px;margin:0 auto;flex-wrap:wrap}
.hdr .lg{width:46px;height:46px;flex:none;filter:drop-shadow(0 6px 18px rgba(168,85,247,.5))}
.hdr .bn b{font-size:15px;background:linear-gradient(90deg,#d4a017,#a855f7);-webkit-background-clip:text;background-clip:text;color:transparent;display:block;line-height:1.2}
.hdr .bn span{font-size:11px;color:#a78bfa}
.hdr .mn{margin-right:auto;display:flex;gap:6px;flex-wrap:wrap}
.hdr .mn a{color:#c4b5fd;text-decoration:none;font-size:13px;padding:8px 14px;border-radius:10px;border:1px solid transparent;transition:.2s}
.hdr .mn a:hover{border-color:rgba(168,85,247,.4);background:rgba(168,85,247,.1)}
.hdr .btn{background:linear-gradient(90deg,var(--cy2),var(--cy));color:#fff;border:0;border-radius:11px;padding:9px 18px;font:inherit;font-weight:700;cursor:pointer;text-decoration:none;display:inline-block;box-shadow:0 10px 24px -10px rgba(168,85,247,.7)}
.wrap{position:relative;z-index:2;max-width:1100px;margin:0 auto;padding:10px 24px 60px;display:grid;grid-template-columns:1.1fr .9fr;gap:30px;align-items:center}
@media(max-width:820px){.wrap{grid-template-columns:1fr;gap:20px;text-align:center}}
.hero{animation:fadeUp 1s var(--out) .2s both}
@keyframes fadeUp{from{opacity:0;transform:translate3d(0,14px,0)}}
.stage{position:relative;width:min(360px,80vw);margin:0 0 20px;animation:float 8s var(--soft) 1.6s infinite}
@media(max-width:820px){.stage{margin:0 auto 20px}}
@keyframes float{0%,100%{transform:translate3d(0,0,0)}50%{transform:translate3d(0,-9px,0)}}
.stage::before{content:"";position:absolute;left:50%;top:48%;width:150%;aspect-ratio:1;margin:-75% 0 0 -75%;border-radius:50%;pointer-events:none;opacity:.7;background:conic-gradient(from 0deg,transparent 0 55%,rgba(168,85,247,.6) 88%,transparent 100%);-webkit-mask:radial-gradient(circle farthest-side,transparent 74%,#000 86%,#000 94%,transparent 100%);mask:radial-gradient(circle farthest-side,transparent 74%,#000 86%,#000 94%,transparent 100%);animation:spin 12s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
.stage img{display:block;width:100%;filter:drop-shadow(0 14px 40px rgba(168,85,247,.55));animation:logoIn 1.4s var(--out) .1s both;position:relative;z-index:1}
@keyframes logoIn{from{opacity:0;transform:scale(.86)}}
.hero h1{font-size:clamp(28px,6vw,46px);line-height:1.1;margin:14px 0 4px;background:linear-gradient(90deg,#d4a017,#a855f7);-webkit-background-clip:text;background-clip:text;color:transparent;font-weight:800}
.hero h2{font-size:clamp(16px,3.5vw,22px);color:#c4b5fd;font-weight:600;margin-bottom:10px}
.hero .tags{color:#a78bfa;font-size:15px;margin:6px 0}
.hero p{color:#9ca3af;font-size:14px;max-width:420px}
@media(max-width:820px){.hero p{margin:0 auto}}
.card{background:rgba(20,8,40,.55);border:1px solid rgba(168,85,247,.3);border-radius:22px;padding:26px;backdrop-filter:blur(14px);box-shadow:0 24px 60px -30px rgba(168,85,247,.6),inset 0 1px 0 rgba(255,255,255,.06);animation:cardIn 1s var(--out) .35s both}
@keyframes cardIn{from{opacity:0;transform:translate3d(0,30px,0) scale(.97)}}
.card h3{font-size:18px;margin-bottom:16px;color:#ffe680;display:flex;align-items:center;gap:8px}
.card ul{list-style:none;margin-bottom:18px}
.card li{padding:7px 0;font-size:14px;color:#ede9fe;display:flex;align-items:center;gap:9px}
.card li::before{content:"✔";color:#22c55e;font-weight:bold;font-size:15px}
.card .btn{width:100%;background:linear-gradient(90deg,var(--cy2),var(--cy));border:0;border-radius:12px;padding:13px;font:inherit;font-weight:800;color:#fff;cursor:pointer;text-decoration:none;display:flex;align-items:center;justify-content:center;gap:8px;box-shadow:0 12px 28px -10px rgba(168,85,247,.7);transition:.2s var(--out)}
.card .btn:hover{box-shadow:0 18px 36px -10px rgba(168,85,247,.9);transform:translateY(-1px)}
.feat{max-width:1100px;margin:0 auto;padding:0 24px 50px;position:relative;z-index:2;display:grid;grid-template-columns:repeat(4,1fr);gap:14px}
@media(max-width:760px){.feat{grid-template-columns:1fr 1fr}}
.fc{background:rgba(20,8,40,.5);border:1px solid rgba(168,85,247,.22);border-radius:18px;padding:20px 16px;text-align:center;backdrop-filter:blur(10px);transition:.25s var(--out)}
.fc:hover{border-color:rgba(168,85,247,.5);transform:translateY(-3px)}
.fc .ic{font-size:30px;margin-bottom:8px;display:block}
.fc b{display:block;font-size:14px;color:#d4a017;margin-bottom:3px}
.fc span{font-size:12px;color:#a78bfa}
.ft{position:relative;z-index:2;text-align:center;padding:24px 16px 40px;color:#6b5b95;font-size:13px;line-height:1.9}
.ft a{color:#c4b5fd;text-decoration:none}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}
</style></head><body>
<div class="orb o1"></div><div class="orb o2"></div>
<canvas id="net" aria-hidden="true"></canvas>
<header class="hdr">
  <img class="lg" src="${cfg.sec || ''}/logo.svg" alt="wolf">
  <div class="bn"><b>MASTER YOUSEF</b><span>WOLF EMPIRE PANEL</span></div>
  <nav class="mn"><a href="#">خانه</a><a href="#guide">راهنما</a><a href="https://t.me/${cfg.SUPPORT_USERNAME}" target="_blank">پشتیبانی</a></nav>
  <a class="btn" href="${cfg.panelPath}">ورود به پنل</a>
</header>
<main class="wrap">
  <div class="hero">
    <div class="stage"><img src="${cfg.sec || ''}/logo.svg" alt="MASTER YOUSEF WOLF"></div>
    <h1>MASTER YOUSEF</h1>
    <h2>SUBSCRIPTION</h2>
    <div class="tags">سریع • امن • پایدار</div>
    <p>✨ به دنیای آزادی متصل شوید... اشتراک اختصاصی مستر یوسف، با سرعت بالا و پشتیبانی ۲۴ ساعته.</p>
  </div>
  <div class="card">
    <h3>👑 اشتراک ویژه مستر یوسف</h3>
    <ul>
      <li>اتصال سریع و پایدار</li>
      <li>پشتیبانی ۲۴ ساعته</li>
      <li>بدون محدودیت سرعت</li>
      <li>قابل استفاده در همه دستگاه‌ها</li>
    </ul>
    <a class="btn" href="https://t.me/${cfg.SUPPORT_USERNAME}" target="_blank">دریافت اشتراک الان ✈</a>
  </div>
</main>
<section class="feat">
  <div class="fc"><span class="ic">🛡️</span><b>امنیت بالا</b><span>رمزنگاری پیشرفته</span></div>
  <div class="fc"><span class="ic">⚡</span><b>سرعت فوق‌العاده</b><span>سرورهای بهینه</span></div>
  <div class="fc"><span class="ic">🎧</span><b>پشتیبانی راه‌ها</b><span>۲۴ ساعته آنلاین</span></div>
  <div class="fc"><span class="ic">∞</span><b>بدون محدودیت</b><span>ترافیک نامحدود</span></div>
</section>
<footer class="ft">
  کانال ما: <a href="${cfg.CHANNEL_URL}" target="_blank">${cfg.CHANNEL_URL}</a> ✈<br>
  👑 ساخته شده توسط 🐺🔥 MASTER YOUSEF
</footer>
<script>
(function(){var c=document.getElementById('net');if(!c)return;
 var weak=(navigator.deviceMemory&&navigator.deviceMemory<=4)||(navigator.hardwareConcurrency&&navigator.hardwareConcurrency<=4);
 if(weak){if(c.parentNode)c.parentNode.removeChild(c);return}
 var x=c.getContext('2d');function rs(){c.width=innerWidth;c.height=innerHeight}rs();
 var P=[],N=Math.min(22,Math.round(innerWidth/55));
 for(var i=0;i<N;i++)P.push({x:Math.random()*c.width,y:Math.random()*c.height,vx:(Math.random()-.5)*.3,vy:(Math.random()-.5)*.3});
 var run=true,last=0;
 function tick(t){if(!run||document.hidden){requestAnimationFrame(tick);return}if(t-last<40){requestAnimationFrame(tick);return}last=t;
  x.clearRect(0,0,c.width,c.height);
  for(var i=0;i<P.length;i++){var p=P[i];p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>c.width)p.vx*=-1;if(p.y<0||p.y>c.height)p.vy*=-1;
   x.beginPath();x.arc(p.x,p.y,1.6,0,7);x.fillStyle='rgba(168,85,247,.7)';x.fill();
   for(var j=i+1;j<P.length;j++){var q=P[j],dx=p.x-q.x,dy=p.y-q.y,d=dx*dx+dy*dy;
    if(d<13000){x.globalAlpha=1-d/13000;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(q.x,q.y);x.strokeStyle='rgba(212,160,23,.3)';x.lineWidth=1;x.stroke();x.globalAlpha=1}}}
  requestAnimationFrame(tick)}
 requestAnimationFrame(tick);addEventListener('resize',rs)})();
</script></body></html>`;

const LOGIN = `<!doctype html><html lang="fa" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>MASTER YOUSEF — ورود</title><meta name="robots" content="noindex,nofollow">
<link rel="icon" type="image/svg+xml" href="${cfg.sec || ''}/logo.svg">
<style>
:root{--bg:#06030d;--cy:#a855f7;--cy2:#7c3aed;--gold:#d4a017;--soft:cubic-bezier(.45,0,.55,1);--out:cubic-bezier(.22,1,.36,1)}
*{box-sizing:border-box;margin:0;padding:0}
body{min-height:100svh;display:grid;place-items:center;background:radial-gradient(60% 50% at 15% -5%,rgba(124,58,237,.25),transparent 70%),radial-gradient(55% 45% at 88% 105%,rgba(168,85,247,.18),transparent 70%),var(--bg);color:#ede9fe;font-family:Tahoma,"Segoe UI",system-ui,sans-serif;overflow-x:hidden;padding:20px}
.orb{position:fixed;border-radius:50%;pointer-events:none;z-index:0;will-change:transform}
.o1{width:48vmax;height:48vmax;left:-16vmax;bottom:-22vmax;background:radial-gradient(circle,rgba(168,85,247,.4) 0%,rgba(40,15,70,.2) 45%,transparent 70%);animation:dr1 38s var(--soft) infinite}
.o2{width:36vmax;height:36vmax;right:-12vmax;top:-16vmax;background:radial-gradient(circle,rgba(212,160,23,.18),transparent 68%);animation:dr2 44s var(--soft) infinite}
@keyframes dr1{0%,100%{transform:translate3d(0,0,0) scale(1)}50%{transform:translate3d(5vmax,-4vmax,0) scale(1.1)}}
@keyframes dr2{0%,100%{transform:translate3d(0,0,0) scale(1)}50%{transform:translate3d(-4vmax,5vmax,0) scale(1.1)}}
#net{position:fixed;inset:0;width:100%;height:100%;z-index:0;pointer-events:none}
.wrap{position:relative;z-index:2;width:min(960px,100%);display:grid;grid-template-columns:1fr 1fr;gap:24px;align-items:center}
@media (max-width:820px){.wrap{grid-template-columns:1fr;gap:18px}}
.stage{position:relative;width:min(360px,72vw);margin:0 auto;animation:float 8s var(--soft) 1.4s infinite}
@keyframes float{0%,100%{transform:translate3d(0,0,0)}50%{transform:translate3d(0,-9px,0)}}
.stage::before{content:"";position:absolute;left:50%;top:48%;width:150%;aspect-ratio:1;margin:-75% 0 0 -75%;border-radius:50%;pointer-events:none;opacity:.7;background:conic-gradient(from 0deg,transparent 0 55%,rgba(168,85,247,.6) 88%,transparent 100%);-webkit-mask:radial-gradient(circle farthest-side,transparent 74%,#000 86%,#000 94%,transparent 100%);mask:radial-gradient(circle farthest-side,transparent 74%,#000 86%,#000 94%,transparent 100%);animation:spin 12s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
.stage img{display:block;width:100%;filter:drop-shadow(0 14px 40px rgba(168,85,247,.55));animation:logoIn 1.4s var(--out) .1s both;position:relative;z-index:1}
@keyframes logoIn{from{opacity:0;transform:scale(.86)}}
.brand{text-align:center;animation:fadeUp 1s var(--out) 1s both}
@keyframes fadeUp{from{opacity:0;transform:translate3d(0,12px,0)}}
.brand h1{font-size:clamp(20px,5vw,30px);letter-spacing:.5px;margin-top:6px;background:linear-gradient(90deg,#d4a017,#a855f7);-webkit-background-clip:text;background-clip:text;color:transparent;font-weight:800}
.brand .sub{color:#a78bfa;font-size:13px;margin-top:4px}
.brand .tag{margin-top:8px;font-size:11.5px;color:#c4b5fd}
.card{background:rgba(20,8,40,.55);border:1px solid rgba(168,85,247,.3);border-radius:24px;padding:28px 26px;backdrop-filter:blur(14px);box-shadow:0 24px 60px -30px rgba(168,85,247,.6),inset 0 1px 0 rgba(255,255,255,.06);animation:cardIn 1s var(--out) .2s both}
@keyframes cardIn{from{opacity:0;transform:translate3d(0,30px,0) scale(.97)}}
.tabs{display:flex;gap:6px;background:rgba(0,0,0,.3);border-radius:12px;padding:4px;margin-bottom:18px}
.tabs button{flex:1;background:transparent;border:0;color:#a78bfa;padding:9px;font:inherit;font-size:13px;border-radius:9px;cursor:pointer;transition:.25s var(--soft)}
.tabs button.on{background:linear-gradient(90deg,var(--cy2),var(--cy));color:#fff;font-weight:700}
.field{margin-bottom:12px}
.field label{display:block;font-size:12px;color:#c4b5fd;margin-bottom:5px}
input{width:100%;background:rgba(255,255,255,.05);color:#ede9fe;border:1px solid rgba(168,85,247,.25);border-radius:12px;padding:11px 13px;font:inherit;font-size:14px;text-align:right;transition:.25s var(--soft)}
input::placeholder{color:#6b5b95}
input:focus{outline:0;border-color:var(--cy);box-shadow:0 0 0 4px rgba(168,85,247,.18);background:rgba(255,255,255,.08)}
button.p{width:100%;background:linear-gradient(90deg,var(--cy2),var(--cy));border:0;border-radius:12px;padding:12px;font:inherit;font-weight:800;color:#fff;cursor:pointer;transition:.2s var(--out);box-shadow:0 12px 28px -10px rgba(168,85,247,.7);position:relative;overflow:hidden;margin-top:4px}
button.p:hover{box-shadow:0 18px 36px -10px rgba(168,85,247,.9)}
button.p:disabled{opacity:.6;cursor:wait}
.err{min-height:18px;font-size:12px;color:#fb7185;margin:8px 0 0;text-align:center}
.shake{animation:shake .4s}
@keyframes shake{20%,60%{transform:translateX(-6px)}40%,80%{transform:translateX(6px)}}
.divider{display:flex;align-items:center;gap:10px;margin:16px 0 12px;color:#6b5b95;font-size:11px}
.divider::before,.divider::after{content:"";flex:1;height:1px;background:rgba(168,85,247,.2)}
.plans{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin-bottom:14px}
.plan{background:rgba(255,255,255,.04);border:1px solid rgba(168,85,247,.2);border-radius:12px;padding:10px 8px;text-align:center}
.plan b{display:block;font-size:13px;color:#d4a017;margin-bottom:2px}
.plan span{font-size:10.5px;color:#a78bfa}
.row2{display:flex;gap:8px}
.row2 a{flex:1;text-align:center;text-decoration:none;color:#ede9fe;font-size:12px;padding:9px;border-radius:10px;border:1px solid rgba(168,85,247,.25);background:rgba(255,255,255,.04);transition:.2s}
.row2 a:hover{border-color:var(--cy);background:rgba(168,85,247,.12)}
.hidden{display:none}
@media (prefers-reduced-motion:reduce){*{animation:none!important}}
</style></head><body>
<div class="orb o1"></div><div class="orb o2"></div>
<canvas id="net" aria-hidden="true"></canvas>
<div class="wrap">
  <div class="stage"><img src="${cfg.sec || ''}/logo.svg" alt="MASTER YOUSEF WOLF"></div>
  <div class="brand">
    <h1>👑 MASTER YOUSEF 🐺🔥</h1>
    <div class="sub">WOLF EMPIRE — SUB ULTIMATE</div>
    <div class="tag">پنل مدیریت اشتراک اختصاصی</div>
    <div class="card" id="card">
      <div class="tabs"><button id="t-admin" class="on" onclick="switchTab('admin')">ورود مدیر</button><button id="t-user" onclick="switchTab('user')">ورود کاربر</button></div>
      <form id="f" autocomplete="off">
        <div class="field"><label>نام کاربری</label><input id="u" placeholder="نام کاربری مدیر" autocomplete="username" required></div>
        <div class="field"><label>رمز عبور</label><input id="p" type="password" placeholder="رمز عبور" autocomplete="current-password" required></div>
        <button class="p" id="b" type="submit">ورود به پنل مدیریت</button>
        <div class="err" id="e"></div>
        <div class="divider">بازیابی رمز عبور</div>
        <div class="row2"><a href="https://t.me/${cfg.SUPPORT_USERNAME}" target="_blank" rel="noopener">پشتیبانی تلگرام</a><a href="${cfg.CHANNEL_URL}" target="_blank" rel="noopener">کانال VPNStan</a></div>
      </form>
      <form id="fu" class="hidden" autocomplete="off" onsubmit="return userLogin(event)">
        <div class="field"><label>توکن اشتراک</label><input id="ut" placeholder="توکن اختصاصی ساب شما (UUID)" required></div>
        <button class="p" type="submit">مشاهده‌ی اشتراک من</button>
        <div class="err" id="eu"></div>
        <div class="divider">معرفی اشتراک‌ها</div>
        <div class="plans">
          <div class="plan"><b>یک ماهه</b><span>۱۵۰ هزار تومان</span></div>
          <div class="plan"><b>سه ماهه</b><span>۳۸۰ هزار تومان</span></div>
          <div class="plan"><b>یک ساله</b><span>۹۹۰ هزار تومان</span></div>
        </div>
        <div class="row2"><a href="https://t.me/${cfg.SUPPORT_USERNAME}" target="_blank" rel="noopener">خرید اشتراک</a><a href="${cfg.CHANNEL_URL}" target="_blank" rel="noopener">کانال</a></div>
      </form>
    </div>
  </div>
</div>
<script>
(function(){var c=document.getElementById('net');if(!c)return;
 var weak=(navigator.deviceMemory&&navigator.deviceMemory<=4)||(navigator.hardwareConcurrency&&navigator.hardwareConcurrency<=4);
 if(weak){if(c.parentNode)c.parentNode.removeChild(c);return}
 var x=c.getContext('2d');function rs(){c.width=innerWidth;c.height=innerHeight}rs();
 var P=[],N=Math.min(20,Math.round(innerWidth/60));
 for(var i=0;i<N;i++)P.push({x:Math.random()*c.width,y:Math.random()*c.height,vx:(Math.random()-.5)*.3,vy:(Math.random()-.5)*.3});
 var run=true,last=0;
 function tick(t){if(!run||document.hidden){requestAnimationFrame(tick);return}if(t-last<40){requestAnimationFrame(tick);return}last=t;
  x.clearRect(0,0,c.width,c.height);
  for(var i=0;i<P.length;i++){var p=P[i];p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>c.width)p.vx*=-1;if(p.y<0||p.y>c.height)p.vy*=-1;
   x.beginPath();x.arc(p.x,p.y,1.5,0,7);x.fillStyle='rgba(168,85,247,.7)';x.fill();
   for(var j=i+1;j<P.length;j++){var q=P[j],dx=p.x-q.x,dy=p.y-q.y,d=dx*dx+dy*dy;
    if(d<13000){x.globalAlpha=1-d/13000;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(q.x,q.y);x.strokeStyle='rgba(212,160,23,.3)';x.lineWidth=1;x.stroke();x.globalAlpha=1}}}
  requestAnimationFrame(tick)}
 requestAnimationFrame(tick);addEventListener('resize',rs)})();
function switchTab(t){var a=document.getElementById('t-admin'),u=document.getElementById('t-user'),f=document.getElementById('f'),fu=document.getElementById('fu');
 if(t==='admin'){a.classList.add('on');u.classList.remove('on');f.classList.remove('hidden');fu.classList.add('hidden')}
 else{u.classList.add('on');a.classList.remove('on');fu.classList.remove('hidden');f.classList.add('hidden')}}
function userLogin(e){e.preventDefault();var t=document.getElementById('ut').value.trim();if(!t){return false}location.href='${cfg.sec||''}/sub/'+encodeURIComponent(t)+'?view';return false}
var B=${JSON.stringify(cfg.sec)};
$('f').onsubmit=async function(ev){ev.preventDefault();
 var b=document.getElementById('b'),e=document.getElementById('e');e.textContent='';
 b.disabled=true;try{
  var r=await fetch(B+'/api/login',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({u:document.getElementById('u').value,p:document.getElementById('p').value})});
  if(r.ok){location.href=B+'/panel';return}
  var j=await r.json().catch(function(){return{}});
  e.textContent=j.error||'ورود ناموفق بود';var c=document.getElementById('card');c.classList.remove('shake');void c.offsetWidth;c.classList.add('shake');
 }catch(x){e.textContent='خطای شبکه'}
 b.disabled=false};
function $(i){return document.getElementById(i)}
</script></body></html>`;

module.exports = { COVER_PAGE, LOGIN, LOGO_SVG, QR_SRC };
// PAGE and SUB_PAGE are loaded lazily from pages-admin.js and pages-sub.js
const adminPages = require('./pages-admin');
const subPages = require('./pages-sub');
module.exports.PAGE = adminPages.PAGE;
module.exports.SUB_PAGE = subPages.SUB_PAGE;
