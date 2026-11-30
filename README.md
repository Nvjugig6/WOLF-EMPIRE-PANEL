# 👑 MASTER YOUSEF — WOLF EMPIRE 🐺🔥

> پنل مدیریت اشتراک **خودکفا** + ربات تلگرام + موتور پروکسی واقعی VLESS/VMess/Trojan/Shadowsocks.
> اجرا روی **cloady.com** (یا هر Node.js PaaS / VPS).

پشتیبانی: [@Kmnbvczx0090](https://t.me/Kmnbvczx0090) · کانال: [t.me/vpnstan1](https://t.me/vpnstan1)

---

## ✨ ویژگی‌ها

### سه صفحه‌ی کامل
- **صفحه‌ی فرود** — گرگ سلطنتی با تاج طلایی و چشم‌های بنفش نئونی، کارت اشتراک ویژه، ۴ feature card.
- **پنل مدیریت** — منوی کناری ۸ تب، ۴ کارت آماری، نمودار ۷ روزه، مدیریت کاربران، نودها، IP تمیز، بکاپ، گزارش فعالیت، تنظیمات.
- **پنل ساب کاربر** — حلقه‌ی مصرف %، QR واقعی، لینک اختصاصی، نمودار ۳۰ روزه، راهنما، پشتیبانی.

### ۱۰ قابلیت ویژه
1. **چند دستگاه** — کنترل تعداد اتصال همزمان هر کاربر
2. **تست سرعت/پینگ** — latency واقعی به هر هاست از داخل پنل
3. **نمودار ۳۰ روزه** — مصرف روزانه هر کاربر
4. **تمدید خودکار** — auto-renew با اعتبار معرفی
5. **سیستم معرفی (Referral)** — لینک دعوت + اعتبار روزانه
6. **اعلان هوشمند** — هشدار انقضا/سهمیه در تلگرام
7. **تم تیره/روشن** — theme toggle در پنل ساب
8. **چندزبانه** — فارسی / انگلیسی / عربی در پنل ساب
9. **خروجی ZIP** — export همه کانفیگ‌ها
10. **ربات تلگرام کامل** — کاربران و ادمین‌ها از تلگرام مدیریت می‌کنند

### موتور پروکسی واقعی
- **VLESS · VMess · Trojan · Shadowsocks** روی WebSocket
- AES-GCM / HKDF / VMess AEAD / keccak (SHAKE) — همگی از Web Crypto (Node 18+)
- پورت‌های TLS: 443, 2053, 2083, 2087, 2096, 8443
- IP تمیز از منابع به‌روز واقعی
- کنترل حجم/انقضا/چنددستگاه به‌صورت زنده

---

## 🏗️ معماری

```
wolf-empire/
├── src/
│   ├── server.js        # Express + ws + bot launcher
│   ├── config.js        # env config
│   ├── db.js            # PostgreSQL pool + models
│   ├── migrate.js       # auto schema migration
│   ├── auth.js          # HMAC session cookie
│   ├── api.js           # admin API + sub handler
│   ├── proxy.js         # REAL VLESS/VMess/SS/Trojan engine (node:net + ws)
│   ├── bot.js           # Telegram bot (telegraf)
│   ├── pages.js         # HTML pages entry
│   ├── pages-static.js  # LOGO_SVG + QR_SRC (auto-extracted)
│   ├── pages-admin.js   # admin dashboard HTML
│   └── pages-sub.js     # user sub dashboard HTML
├── db/
│   └── schema.sql       # PostgreSQL schema (idempotent)
├── public/              # (reserved for future static assets)
├── docs/                # (reserved)
├── Dockerfile           # cloady / any PaaS / VPS
├── package.json
├── .env.example
├── .gitignore
└── README.md
```

| بخش | تکنولوژی |
|---|---|
| بک‌اند | Node.js 20 + Express |
| موتور پروکسی | `node:net` + `ws` + Web Crypto (VLESS/VMess/TR/SS واقعی) |
| دیتابیس | PostgreSQL |
| احراز هویت | کوکی HMAC امضاشده (۲۴ ساعت) |
| ربات تلگرام | Telegraf (polling یا webhook) |
| QR | encoder واقعی (byte mode, ECC M) + `qrcode` |
| نمودار | SVG اینلاین |
| UI | HTML/CSS/JS اینلاین، Glassmorphism، تم Wolf Empire |

---

## 🚀 نصب محلی (توسعه)

```bash
git clone <your-repo> wolf-empire
cd wolf-empire
cp .env.example .env
# .env را ویرایش کن (DATABASE_URL, ADMIN_PASS, BOT_TOKEN, ...)
npm install
npm run migrate    # ساخت جداول (idempotent)
npm start          # http://localhost:8080
```

به یک PostgreSQL محلی نیاز داری (مثلا `docker run -d -p 5432:5432 -e POSTGRES_PASSWORD=pg -e POSTGRES_DB=wolf_empire postgres:16`).

---

## ☁️ دیپلوی روی cloady.com

### روش ۱: از داشبورد (ساده‌ترین)

1. وارد [cloady.com](https://cloady.com) شو.
2. **New application** → **GitHub repo** → ریپو را وصل کن.
3. تنظیمات:
   - **Source**: GitHub repo
   - **Build command**: `npm install` (cloady خودش تشخیص می‌دهد)
   - **Start command**: `node src/server.js`
   - **Port**: `8080` (یا همان `PORT` env که cloady می‌دهد)
4. **Environment variables** را از `.env.example` کپی کن و پر کن:
   - `DATABASE_URL` — از یک PostgreSQL که روی cloady می‌سازی بگیر
   - `ADMIN_USER`, `ADMIN_PASS`
   - `BOT_TOKEN`, `BOT_ADMINS`, `SUPPORT_USERNAME`, `CHANNEL_URL`
   - `PUBLIC_URL` — بعد از اولین دیپلوی، URL اپ را اینجا بگذار و دوباره دیپلوی کن
   - `BOT_MODE=webhook` (پیشنهادی روی cloady)
5. **Create database**: از کاتالوگ PostgreSQL بساز، `DATABASE_URL` را بردار.
6. **Deploy**. اولین بوت، `migrate.js` خودکار جداول را می‌سازد.

### روش ۲: از CLI

```bash
npm install -g cloady
cloady login
cloady deploy github.com/<you>/wolf-empire
```

### دامنه‌ی اختصاصی

Settings → Domains → هاست را اضافه کن. cloady DNS records و TLS را خودش مدیریت می‌کند. سپس `PUBLIC_URL` را به دامنه‌ی اختصاصی تغییر بده.

### ربات تلگرام (webhook)

با `BOT_MODE=webhook`، اپ خودش `/bot/webhook` را setWebhook می‌کند. مطمئن شو `PUBLIC_URL` درست است (دامنه‌ی cloady یا اختصاصی).

---

## 🔗 مسیرها

| چیست | آدرس |
|---|---|
| فرود | `/` |
| پنل مدیریت | `${SECRET_PATH}/panel` |
| ورود | `${SECRET_PATH}/login` |
| API | `${SECRET_PATH}/api/*` |
| ساب هر کاربر (کلاینت) | `${SECRET_PATH}/sub/<UUID>` |
| صفحه‌ی GUI ساب | `${SECRET_PATH}/sub/<UUID>?view` |
| WebSocket (پروکسی) | `/api/v1/stream/<tag>/<v\|m\|s\|t>/<UUID>` |
| Bot webhook | `${SECRET_PATH}/bot/webhook` |

اگر `SECRET_PATH` تنظیم نکنی، مسیرها در root هستند.

---

## 🤖 دستورات ربات تلگرام

### کاربران
- `/start` — منوی اصلی
- `/sub` — دریافت کانفیگ‌ها + QR
- `/usage` — وضعیت اشتراک
- `/referral` — لینک دعوت + اعتبار
- `/ping <host>` — تست پینگ
- `/support`, `/channel`, `/help`

### ادمین‌ها (`BOT_ADMINS`)
- `/users` — لیست کاربران
- `/adduser <name> <days> <quotaGB>` — ساخت کاربر
- `/deluser <uuid>` — حذف کاربر
- `/extend <uuid> <days>` — تمدید
- `/quota <uuid> <GB>` — تنظیم حجم
- `/stats` — آمار کلی
- `/broadcast <message>` — پیام همگانی

---

## 🔧 متغیرهای محیطی

| متغیر | ضروری | توضیح |
|---|---|---|
| `DATABASE_URL` | ✅ | PostgreSQL connection string |
| `ADMIN_USER` | ✅ | نام کاربری مدیر (پیش‌فرض admin) |
| `ADMIN_PASS` | ✅ | رمز مدیر |
| `BOT_TOKEN` | ❌ | توکن ربات از @BotFather |
| `BOT_ADMINS` | ❌ | آیدی‌های تلگرامی ادمین‌ها (کاما‌ جدا) |
| `PUBLIC_URL` | ✅ | URL عمومی اپ (برای sub link + webhook) |
| `SECRET_PATH` | ❌ | مسیر مخفی پنل/ساب |
| `BOT_MODE` | ❌ | `poll` (پیش‌فرض) یا `webhook` |
| `SUPPORT_USERNAME` | ❌ | یوزرنیم پشتیبانی (پیش‌فرض Kmnbvczx0090) |
| `CHANNEL_URL` | ❌ | لینک کانال (پیش‌فرض t.me/vpnstan1) |
| `PROXYIP` | ❌ | fallback proxy IP |
| `DOH_URL` | ❌ | DNS-over-HTTPS برای UDP relay |
| `SERVER_NAME` | ❌ | نام نمایشی سرور |

---

## 🔒 امنیت

- رمز مدیر هرگز در کد نیست — فقط در env/secret.
- کوکی‌های session با HMAC امضاشده (با `ADMIN_PASS`). عوض کردن رمز = ابطال همه‌ی نشست‌ها.
- بکاپ/ریستور JSON سازگار با فرمت‌های قدیمی `PhantomVault` و `MF-Panel`.
- throttle ضد بروت‌فورس ورود (۸ تلاش ناموفق در ۵ دقیقه = مسدود).

---

## 👑 برندینگ

**MASTER YOUSEF WOLF EMPIRE — SUB ULTIMATE**

👑 ساخته شده توسط MASTER YOUSEF 🐺🔥
پشتیبانی: @Kmnbvczx0090 · کانال: t.me/vpnstan1
