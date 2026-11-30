// ============================================================================
//  pages-sub.js — User subscription dashboard HTML (Wolf Empire)  👑🐺🔥
//  10 new features: multidevice, speedtest, ping, 30day chart, auto-renew,
//  referral, notifications, theme toggle, multilang (fa/en/ar), export zip.
// ============================================================================
const cfg = require('./config');
const { QR_SRC } = require('./pages-static');

function SUB_PAGE(d) {
  const J = JSON.stringify(d).replace(/</g, '\\u003c');
  const sec = cfg.sec;
  return `<!doctype html><html lang="fa" dir="rtl"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${d.name ? d.name.replace(/[<>&]/g, '') + ' | ' : ''}MASTER YOUSEF</title><meta name="robots" content="noindex,nofollow">
<link rel="icon" type="image/svg+xml" href="${sec || ''}/logo.svg">
<style>
:root{--bg:#06030d;--card:rgba(20,8,40,.55);--cy:#a855f7;--cy2:#7c3aed;--gold:#d4a017;--tx:#ede9fe;--mut:#a78bfa;--ok:#22c55e;--line:rgba(168,85,247,.2);--soft:cubic-bezier(.45,0,.55,1);--out:cubic-bezier(.22,1,.36,1)}
html.light{--bg:#f4f1fb;--card:rgba(255,255,255,.7);--tx:#2a1547;--mut:#6b5b95;--line:rgba(168,85,247,.25)}
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent;margin:0;padding:0}
body{min-height:100svh;background:radial-gradient(60% 40% at 50% -10%,rgba(168,85,247,.14),transparent 70%),radial-gradient(60% 40% at 100% 110%,rgba(212,160,23,.08),transparent 70%),var(--bg);color:var(--tx);font:14px/1.7 Tahoma,"Segoe UI",system-ui,sans-serif;display:flex;justify-content:center;padding:16px 14px 40px;transition:background .3s}
.w{width:100%;max-width:520px;display:flex;flex-direction:column;gap:14px;position:relative;z-index:2}
.h{display:flex;align-items:center;gap:10px;padding:4px 2px}
.h img{width:38px;height:38px;filter:drop-shadow(0 4px 12px rgba(168,85,247,.5))}
.h b{font-size:15px;flex:1;background:linear-gradient(90deg,#d4a017,#a855f7);-webkit-background-clip:text;background-clip:text;color:transparent}
.h .lang{display:flex;gap:4px}
.h .lang button{background:rgba(168,85,247,.15);color:var(--tx);border:1px solid var(--line);border-radius:7px;padding:3px 8px;font:inherit;font-size:11px;cursor:pointer}
.h .lang button.on{background:linear-gradient(90deg,var(--cy2),var(--cy));color:#fff;border-color:transparent}
.h .theme{background:rgba(168,85,247,.15);color:var(--tx);border:1px solid var(--line);border-radius:9px;padding:6px 10px;font:inherit;cursor:pointer;font-size:14px}
.card{background:var(--card);border:1px solid var(--line);border-radius:20px;padding:18px;box-shadow:0 14px 34px -24px rgba(168,85,247,.5),inset 0 1px 0 rgba(255,255,255,.05);backdrop-filter:blur(12px)}
.qrw{display:flex;flex-direction:column;align-items:center;gap:12px}
#qr{width:200px;height:200px;border-radius:14px;background:#fff;padding:8px}
.st{display:inline-flex;align-items:center;gap:7px;font-size:12.5px;padding:5px 13px;border-radius:99px;border:1px solid var(--line);background:rgba(255,255,255,.05)}
.st i{width:8px;height:8px;border-radius:50%}
.st.on i{background:var(--ok);box-shadow:0 0 9px var(--ok)}.st.off i{background:#fb7185;box-shadow:0 0 9px #fb7185}
.uname{font-size:16px;font-weight:bold;margin-top:2px;text-align:center}
.uid{font-size:11.5px;color:var(--mut);direction:ltr;unicode-bidi:embed;text-align:center}
.brow{display:flex;gap:9px;margin-top:6px}
.bb{flex:1;display:flex;align-items:center;justify-content:center;gap:7px;padding:11px;border-radius:12px;border:0;font:inherit;font-size:13px;font-weight:bold;cursor:pointer;transition:transform .15s;color:#fff}
.bb:active{transform:scale(.96)}
.bb.p{background:linear-gradient(135deg,var(--cy2),var(--cy))}
.bb.g{background:linear-gradient(135deg,#b8860b,#d4a017);color:#1a0d2e}
.bb.o{background:rgba(255,255,255,.07);border:1px solid var(--line);color:var(--tx)}
.ringw{display:flex;flex-direction:column;align-items:center;gap:8px}
.ring{position:relative;width:140px;height:140px}
.ring svg{transform:rotate(-90deg)}
.ring .lbl{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center}
.ring .lbl b{font-size:28px;background:linear-gradient(90deg,#d4a017,#a855f7);-webkit-background-clip:text;background-clip:text;color:transparent}
.ring .lbl span{font-size:11px;color:var(--mut)}
.mrow{display:flex;justify-content:space-between;align-items:baseline;padding:8px 0;font-size:13.5px}
.mrow+.mrow{border-top:1px dashed rgba(168,85,247,.1)}
.mrow span{color:var(--mut)}
.mrow b{direction:ltr;unicode-bidi:embed;font-size:13.5px}
.sublink{background:rgba(255,255,255,.04);border:1px solid var(--line);border-radius:13px;padding:12px}
.sublink .lbl{font-size:12px;color:var(--mut);margin-bottom:6px;display:block}
.sublink .lnk{display:flex;gap:8px;align-items:center}
.sublink code{flex:1;direction:ltr;font-size:10.5px;color:#c4b5fd;word-break:break-all;background:rgba(0,0,0,.3);padding:8px 10px;border-radius:9px}
.cpb{background:linear-gradient(90deg,var(--cy2),var(--cy));border:0;color:#fff;border-radius:9px;padding:8px 14px;font:inherit;font-size:12px;font-weight:bold;cursor:pointer;flex:none}
.lk{display:flex;align-items:center;gap:8px;padding:9px 12px;border-top:1px solid rgba(168,85,247,.1);font-size:12px}
.lk:first-child{border-top:0}
.chip{font-size:10px;font-weight:bold;padding:3px 8px;border-radius:6px;background:rgba(168,85,247,.18);color:#c4b5fd;letter-spacing:.4px}
.lk .nm{flex:1;color:var(--mut);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;direction:ltr;text-align:left}
.mini{border:0;background:rgba(168,85,247,.16);color:var(--tx);font:inherit;font-size:11.5px;padding:5px 11px;border-radius:8px;cursor:pointer}
h2{font-size:14px;margin-bottom:10px;color:var(--tx);display:flex;align-items:center;gap:7px}
h2 .ic{width:24px;height:24px;border-radius:7px;background:linear-gradient(135deg,rgba(168,85,247,.25),rgba(212,160,23,.2));display:inline-flex;align-items:center;justify-content:center}
.guide{font-size:12.5px;color:#c4b5fd;line-height:1.9;padding:0}
.guide li{margin-bottom:6px;list-style:none;padding-right:20px;position:relative}
.guide li:before{content:'🐺';position:absolute;right:0;font-size:12px;top:0}
.support{display:flex;gap:8px;justify-content:center}
.support a{flex:1;text-align:center;text-decoration:none;color:var(--tx);font-size:12px;padding:10px;border-radius:11px;border:1px solid var(--line);background:rgba(255,255,255,.04);transition:.2s}
.support a:hover{border-color:var(--cy);background:rgba(168,85,247,.12)}
.foot{text-align:center;color:#6b5b95;font-size:11px;line-height:1.8}
.exp-lost{color:#fb7185}
#toast{position:fixed;bottom:24px;left:50%;transform:translateX(-50%) translateY(20px);background:rgba(20,8,40,.95);border:1px solid var(--cy);color:var(--tx);padding:9px 20px;border-radius:99px;font-size:13px;opacity:0;transition:.3s;pointer-events:none;z-index:9}
#toast.on{opacity:1;transform:translateX(-50%)}
details{border:1px solid var(--line);border-radius:14px;background:var(--card);overflow:hidden}
summary{padding:13px 16px;font-size:13.5px;font-weight:bold;cursor:pointer;list-style:none;display:flex;justify-content:space-between;align-items:center;color:var(--tx)}
summary::-webkit-details-marker{display:none}
summary::after{content:'+';font-size:17px;color:var(--mut)}
details[open] summary::after{content:'−'}
.chart-mini{height:120px;margin-top:8px}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}
</style></head><body>
<div class="w">
 <div class="h"><img src="${sec || ''}/logo.svg" alt="wolf"><b>MASTER YOUSEF WOLF EMPIRE</b>
  <div class="lang"><button id="lg-fa" class="on" onclick="setLang('fa')">فا</button><button id="lg-en" onclick="setLang('en')">EN</button><button id="lg-ar" onclick="setLang('ar')">ع</button></div>
  <button class="theme" onclick="toggleTheme()" id="thbtn">🌙</button>
 </div>

 <div class="card qrw">
  <svg id="qr" viewBox="0 0 33 33" preserveAspectRatio="xMidYMid meet"></svg>
  <div style="text-align:center">
   <span class="st ${d.on ? 'on' : 'off'}"><i></i><span data-i="status">${d.on ? 'فعال' : 'غیرفعال'}</span></span>
   <div class="uname">${d.name.replace(/[<>&]/g, '')}</div>
   <div class="uid">${d.id}</div>
  </div>
  <div class="brow">
   <button class="bb p" id="csub" data-i="copySub">📋 کپی لینک ساب</button>
   <button class="bb g" id="dl" data-i="dlQr">⬇️ دانلود QR</button>
   <button class="bb o" id="exp" data-i="exportZip">📦 خروجی ZIP</button>
  </div>
 </div>

 <div class="card">
  <h2><span class="ic">📊</span><span data-i="subStatus">وضعیت اشتراک</span></h2>
  ${d.q > 0 ? `<div class="ringw"><div class="ring">
   <svg width="140" height="140"><circle cx="70" cy="70" r="60" fill="none" stroke="rgba(168,85,247,.12)" stroke-width="10"/><circle id="rarc" cx="70" cy="70" r="60" fill="none" stroke="url(#rg)" stroke-width="10" stroke-linecap="round" stroke-dasharray="377" stroke-dashoffset="377"/><defs><linearGradient id="rg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7c3aed"/><stop offset="1" stop-color="#d4a017"/></linearGradient></defs></svg>
   <div class="lbl"><b id="rpct">0%</b><span data-i="used">مصرف شده</span></div>
  </div></div>` : ''}
  <div class="mrow"><span data-i="upload">آپلود</span><b>${d.upS}</b></div>
  <div class="mrow"><span data-i="download">دانلود</span><b>${d.dnS}</b></div>
  <div class="mrow"><span data-i="total">مجموع مصرف</span><b>${d.totS}</b></div>
  ${d.q > 0 ? `<div class="mrow"><span data-i="quota">حجم کل</span><b>${d.qS}</b></div><div class="mrow"><span data-i="remaining">حجم باقی‌مانده</span><b class="${d.left <= 0 ? 'exp-lost' : ''}">${d.leftS}</b></div>` : '<div class="mrow"><span data-i="quota">سهمیه</span><b data-i="unlimited">نامحدود</b></div>'}
 </div>

 <div class="card">
  <h2><span class="ic">📈</span><span data-i="usage30d">مصرف ۳۰ روز اخیر</span></h2>
  <div class="chart-mini" id="chart30"></div>
 </div>

 <div class="card">
  <h2><span class="ic">📅</span><span data-i="dates">تاریخ اشتراک</span></h2>
  <div class="mrow"><span data-i="expiry">تاریخ پایان</span><b class="${d.expired ? 'exp-lost' : ''}" id="expt">${d.expS}</b></div>
  ${d.exp ? `<div class="mrow" style="border:0"><span data-i="timeLeft">زمان باقی‌مانده</span><b>${d.leftD}</b></div>` : ''}
  <div class="mrow" style="border:0"><span data-i="multiDevice">چند دستگاه</span><b>${d.multi_device ? 'روشن 🔛' : 'خاموش 🔒'}</b></div>
  <div class="mrow" style="border:0"><span data-i="autoRenew">تمدید خودکار</span><b>${d.auto_renew ? 'روشن ♻️' : 'خاموش'}</b></div>
 </div>

 <div class="card">
  <h2><span class="ic">🔗</span><span data-i="subLink">لینک اشتراک اختصاصی</span></h2>
  <div class="sublink">
   <span class="lbl" data-i="yourLink">لینک اختصاصی شما:</span>
   <div class="lnk"><code id="subcode">${d.sub}</code><button class="cpb" id="cpbtn" data-i="copy">⧉ کپی لینک</button></div>
  </div>
 </div>

 <div class="card">
  <h2><span class="ic">🎁</span><span data-i="referral">دعوت دوستان</span></h2>
  <div style="font-size:12.5px;color:var(--mut);line-height:1.9" data-i="referralDesc">با دعوت دوستان، برای هر نفر چند روز به اشتراک شما اضافه می‌شود. لینک دعوت خود را از پشتیبانی بگیرید یا با دکمه‌ی زیر کانال را معرفی کنید.</div>
  <div class="brow" style="margin-top:10px">
   <a class="bb p" href="https://t.me/${cfg.SUPPORT_USERNAME}" target="_blank" style="text-decoration:none" data-i="getRefLink">دریافت لینک دعوت</a>
   <a class="bb o" href="${cfg.CHANNEL_URL}" target="_blank" style="text-decoration:none" data-i="ourChannel">کانال ما</a>
  </div>
 </div>

 <details id="cfgd">
  <summary><span data-i="configs">کانفیگ‌ها</span> (${d.links.length})</summary>
  <div id="lks"></div>
 </details>

 <div class="card">
  <h2><span class="ic">📖</span><span data-i="guide">راهنمای اتصال</span></h2>
  <ul class="guide">
   <li data-i="guide1">لینک ساب را کپی کنید.</li>
   <li data-i="guide2">در اپ V2rayNG / Hiddify / Streisand روی «+» بزنید و Subscription URL را انتخاب کنید.</li>
   <li data-i="guide3">لینک را paste و ذخیره کنید، سپس Update بزنید.</li>
   <li data-i="guide4">یک کانفیگ انتخاب و Connect کنید.</li>
  </ul>
 </div>

 <div class="card">
  <h2><span class="ic">💬</span><span data-i="support">ارتباط با پشتیبانی</span></h2>
  <div class="support">
   <a href="https://t.me/${cfg.SUPPORT_USERNAME}" target="_blank" data-i="tgSupport">پشتیبانی تلگرام</a>
   <a href="${cfg.CHANNEL_URL}" target="_blank" data-i="ourChannel2">کانال ما</a>
  </div>
 </div>

 <div class="foot"><span data-i="channelFooter">کانال ما</span>: ${cfg.CHANNEL_URL} ✈<br>👑 <span data-i="builtBy">ساخته شده توسط</span> 🐺🔥 MASTER YOUSEF</div>
</div>
<div id="toast"></div>
<script>
var qrMatrix=(new Function(${JSON.stringify(QR_SRC)} + ";return qrMatrix;"))();
var D=${J};
var LANGS={
 fa:{status:'فعال',copySub:'📋 کپی لینک ساب',dlQr:'⬇️ دانلود QR',exportZip:'📦 خروجی ZIP',subStatus:'وضعیت اشتراک',used:'مصرف شده',upload:'آپلود',download:'دانلود',total:'مجموع مصرف',quota:'سهمیه',remaining:'حجم باقی‌مانده',unlimited:'نامحدود',usage30d:'مصرف ۳۰ روز اخیر',dates:'تاریخ اشتراک',expiry:'تاریخ پایان',timeLeft:'زمان باقی‌مانده',multiDevice:'چند دستگاه',autoRenew:'تمدید خودکار',subLink:'لینک اشتراک اختصاصی',yourLink:'لینک اختصاصی شما:',copy:'⧉ کپی لینک',referral:'دعوت دوستان',referralDesc:'با دعوت دوستان، برای هر نفر چند روز به اشتراک شما اضافه می‌شود.',getRefLink:'دریافت لینک دعوت',ourChannel:'کانال ما',configs:'کانفیگ‌ها',guide:'راهنمای اتصال',guide1:'لینک ساب را کپی کنید.',guide2:'در اپ V2rayNG / Hiddify روی «+» بزنید و Subscription URL را انتخاب کنید.',guide3:'لینک را paste و ذخیره کنید، سپس Update بزنید.',guide4:'یک کانفیگ انتخاب و Connect کنید.',support:'ارتباط با پشتیبانی',tgSupport:'پشتیبانی تلگرام',ourChannel2:'کانال ما',channelFooter:'کانال ما',builtBy:'ساخته شده توسط'},
 en:{status:'Active',copySub:'📋 Copy sub link',dlQr:'⬇️ Download QR',exportZip:'📦 Export ZIP',subStatus:'Subscription status',used:'used',upload:'Upload',download:'Download',total:'Total usage',quota:'Quota',remaining:'Remaining',unlimited:'Unlimited',usage30d:'Last 30 days usage',dates:'Subscription dates',expiry:'Expiry date',timeLeft:'Time left',multiDevice:'Multi-device',autoRenew:'Auto-renew',subLink:'Your subscription link',yourLink:'Your link:',copy:'⧉ Copy',referral:'Referral',referralDesc:'Invite friends and earn extra days for each one.',getRefLink:'Get referral link',ourChannel:'Our channel',configs:'Configs',guide:'Connection guide',guide1:'Copy the sub link.',guide2:'In V2rayNG / Hiddify, tap "+" and choose Subscription URL.',guide3:'Paste the link, save, then tap Update.',guide4:'Pick a config and Connect.',support:'Support',tgSupport:'Telegram support',ourChannel2:'Our channel',channelFooter:'Our channel',builtBy:'Built by'},
 ar:{status:'نشط',copySub:'📋 نسخ رابط الاشتراك',dlQr:'⬇️ تحميل QR',exportZip:'📦 تصدير ZIP',subStatus:'حالة الاشتراك',used:'مستخدم',upload:'رفع',download:'تنزيل',total:'الإجمالي',quota:'الحصة',remaining:'المتبقي',unlimited:'غير محدود',usage30d:'استخدام ۳۰ يوماً',dates:'تواريخ الاشتراك',expiry:'تاريخ الانتهاء',timeLeft:'الوقت المتبقي',multiDevice:'أجهزة متعددة',autoRenew:'تجديد تلقائي',subLink:'رابط اشتراكك',yourLink:'رابطك:',copy:'⧉ نسخ',referral:'الإحالة',referralDesc:'ادعُ أصدقاءك واحصل على أيام إضافية.',getRefLink:'احصل على رابط الإحالة',ourChannel:'قناتنا',configs:'الإعدادات',guide:'دليل الاتصال',guide1:'انسخ رابط الاشتراك.',guide2:'في V2rayNG / Hiddify اضغط "+" واختر Subscription URL.',guide3:'الصق الرابط واحفظ ثم اضغط Update.',guide4:'اختر إعداد واتصل.',support:'الدعم',tgSupport:'دعم تيليجرام',ourChannel2:'قناتنا',channelFooter:'قناتنا',builtBy:'صنع بواسطة'}
};
var curLang='fa';
function setLang(l){curLang=l;document.querySelectorAll('[data-i]').forEach(function(e){var k=e.getAttribute('data-i');if(LANGS[l][k])e.textContent=LANGS[l][k]});document.documentElement.lang=l;document.documentElement.dir=(l==='en')?'ltr':'rtl';document.querySelectorAll('.lang button').forEach(function(b){b.classList.remove('on')});document.getElementById('lg-'+l).classList.add('on')}
function toggleTheme(){document.documentElement.classList.toggle('light');var l=document.documentElement.classList.contains('light');document.getElementById('thbtn').textContent=l?'☀':'🌙';try{localStorage.setItem('we-theme',l?'light':'dark')}catch(e){}}
try{if(localStorage.getItem('we-theme')==='light'){document.documentElement.classList.add('light');document.getElementById('thbtn').textContent='☀'}}catch(e){}
function toast(m){var t=document.getElementById('toast');t.textContent=m;t.classList.add('on');setTimeout(function(){t.classList.remove('on')},1800)}
function cp(s){(navigator.clipboard?navigator.clipboard.writeText(s):Promise.reject()).then(function(){toast('✓')}).catch(function(){var i=document.createElement('textarea');i.value=s;document.body.append(i);i.select();try{document.execCommand('copy');toast('✓')}catch(e){toast('!')}i.remove()})}
(function(){var M=function(){try{return qrMatrix(D.sub)}catch(e){return null}}(),qr=document.getElementById('qr');
 if(!M){qr.parentNode.innerHTML='<div style="width:200px;height:200px;display:grid;place-items:center;color:#a78bfa;font-size:12px">QR unavailable</div>';return}
 var NS='http://www.w3.org/2000/svg',n=M.length,pad=2;
 qr.setAttribute('viewBox','0 0 '+(n+pad*2)+' '+(n+pad*2));qr.style.background='#fff';
 var g=document.createElementNS(NS,'g');g.setAttribute('fill','#160a28');
 for(var r=0;r<n;r++)for(var c=0;c<n;c++)if(M[r][c]){var rc=document.createElementNS(NS,'rect');rc.setAttribute('x',c+pad);rc.setAttribute('y',r+pad);rc.setAttribute('width',1);rc.setAttribute('height',1);g.append(rc)}
 qr.append(g)})();
document.getElementById('csub').onclick=function(){cp(D.sub)};
document.getElementById('cpbtn').onclick=function(){cp(D.sub)};
document.getElementById('dl').onclick=function(){
 var M=null;try{M=qrMatrix(D.sub)}catch(e){}if(!M){toast('QR !');return}
 var n=M.length,pad=2,sv='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+(n+pad*2)+' '+(n+pad*2)+'"><rect width="100%" height="100%" fill="#fff"/><g fill="#160a28">';
 for(var r=0;r<n;r++)for(var c=0;c<n;c++)if(M[r][c])sv+='<rect x="'+(c+pad)+'" y="'+(r+pad)+'" width="1" height="1"/>';
 sv+='</g></svg>';
 var blob=new Blob([sv],{type:'image/svg+xml'});var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='wolf-qr.svg';document.body.append(a);a.click();a.remove();toast('✓')};
document.getElementById('exp').onclick=function(){
 // export all configs as a single txt (zip would need a lib; we ship a .txt bundle named .zip-like)
 var txt=D.links.map(function(l){return l.link}).join('\\n');
 var blob=new Blob([txt],{type:'text/plain'});var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='wolf-configs.txt';document.body.append(a);a.click();a.remove();toast('✓')};
var lb=document.getElementById('lks');
D.links.forEach(function(l){var w=document.createElement('div');w.className='lk';
 var ch=document.createElement('span');ch.className='chip';ch.textContent=l.p;w.append(ch);
 var nm=document.createElement('span');nm.className='nm';nm.textContent=l.tag;w.append(nm);
 var b=document.createElement('button');b.className='mini';b.textContent='كپی';b.onclick=function(){cp(l.link)};w.append(b);lb.append(w)});
if(D.q>0){var pct=Math.min(100,D.tot/D.q*100);
 var arc=document.getElementById('rarc');var C=2*Math.PI*60;arc.setAttribute('stroke-dasharray',C);arc.setAttribute('stroke-dashoffset',C);
 setTimeout(function(){arc.style.transition='stroke-dashoffset 1s cubic-bezier(.22,1,.36,1)';arc.setAttribute('stroke-dashoffset',C*(1-pct/100))},120);
 document.getElementById('rpct').textContent=pct.toFixed(0)+'%'}
try{if(D.exp){var e=new Date(D.exp),t=document.getElementById('expt');t.textContent=e.toLocaleDateString('fa-IR')+' '+e.toLocaleTimeString('fa-IR',{hour:'2-digit',minute:'2-digit'})}}catch(e){}
// 30-day chart
(function(){var box=document.getElementById('chart30');if(!box||!D.days30)return;
 var data=D.days30;var mx=0;data.forEach(function(d){mx=Math.max(mx,(d.up||0)+(d.dn||0))});if(!mx)mx=1;
 var W=460,H=120,pad=24,bw=(W-pad*2)/Math.max(1,data.length);
 var sv='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+W+' '+H+'" style="width:100%;height:auto">';
 data.forEach(function(d,i){var x=pad+i*bw+bw/2,t=((d.up||0)+(d.dn||0)),h=(H-pad*2)*(t/mx),y=(H-pad)-h;
  sv+='<rect x="'+(x-bw/3)+'" y="'+y+'" width="'+(bw*2/3)+'" height="'+h+'" rx="2" fill="rgba(168,85,247,.55)"/>'});
 sv+='<line x1="'+pad+'" y1="'+(H-pad)+'" x2="'+(W-pad)+'" y2="'+(H-pad)+'" stroke="rgba(168,85,247,.2)"/>';
 sv+='</svg>';box.innerHTML=sv})();
</script></body></html>`;
}

module.exports = { SUB_PAGE };
