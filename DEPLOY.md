# ☁️ راهنمای دیپلوی روی cloady.com — WOLF EMPIRE 👑🐺🔥

> cloady.com یک PaaS است (مثل Render/Railway) که اپ‌های Node.js + PostgreSQL را روی کانتینر اجرا می‌کند.
> این راهنما اپ WOLF EMPIRE را از صفر تا لایو روی cloady بالا می‌آورد.

پشتیبانی: [@Kmnbvczx0090](https://t.me/Kmnbvczx0090)

---

## ۰) پیش‌نیازها

1. **حساب cloady.com** — با ایمیل/Google/GitHub وارد شو (cloady.com → Sign in).
2. **ریپو GitHub** — کد WOLF EMPIRE را به یک ریپو private/push کن.
3. **ربات تلگرام** — از [@BotFather](https://t.me/BotFather) یک ربات بساز، توکن را نگه دار.
4. **آیدی تلگرامی خودت** — از [@userinfobot](https://t.me/userinfobot) بگیر.

---

## ۱) ساخت دیتابیس PostgreSQL

1. داشبورد cloady → **New application** → **Catalog** → جستجوی **Postgres**.
2. نام بده (مثلا `wolf-db`)، منطقه (region) را انتخاب کن (پیشنهادی: `Germany`).
3. **Launch**. چند ثانیه طول می‌کشد.
4. پس از لایو شدن، در صفحه‌ی اپ دیتابیس، بخش **Connection** → `DATABASE_URL` را کپی کن.
   - چیزی شبیه: `postgresql://postgres:PASSWORD@host.cloady.io:5432/postgres`

---

## ۲) ساخت اپ Node.js

1. داشبورد cloady → **New application** → **GitHub repo**.
2. ریپو WOLF EMPIRE را انتخاب کن (اگر private است، اول account link کن).
3. تنظیمات:
   - **Build command**: `npm install --omit=dev` (یا بگذار cloady خودش تشخیص دهد)
   - **Start command**: `node src/server.js`
   - **Port**: `8080` (یا `PORT` که cloady تزریق می‌کند — server.js هر دو را می‌فهمد)
   - **Region**: همان منطقه‌ی دیتابیس (پیشنهادی: Germany)
4. **Environment variables** — همه‌ی این‌ها را اضافه کن:

| Key | Value |
|---|---|
| `DATABASE_URL` | (آن connection string که از مرحله‌ی ۱ گرفتی) |
| `ADMIN_USER` | `yousef` |
| `ADMIN_PASS` | یک رمز قوی (مثلا `MyWolf2026!Strong`) |
| `PUBLIC_URL` | خالی بگذار — بعد از اولین دیپلوی URL را می‌گیریم و پر می‌کنیم |
| `BOT_TOKEN` | توکن ربات از BotFather |
| `BOT_ADMINS` | آیدی تلگرامی خودت (مثلا `123456789`) |
| `BOT_MODE` | `webhook` |
| `SUPPORT_USERNAME` | `Kmnbvczx0090` |
| `CHANNEL_URL` | `https://t.me/vpnstan1` |
| `SERVER_NAME` | `Mr.Yosef` |
| `NODE_ENV` | `production` |

5. **Deploy**. لاگ‌ها را ببین — باید ببینی:
   ```
   ✅ Database schema OK
   🐺🔥 WOLF EMPIRE listening on :8080
      Bot     : webhook @ https://<app-name>-<code>-<workspace>.cloady.io/bot/webhook
   ```

---

## ۳) تنظیم `PUBLIC_URL`

1. پس از لایو شدن، URL اپ را از داشبورد بگیر:
   `https://wolf-empire-ab12cd34-<workspace>.cloady.io`
2. برگرد به **Environment variables** → `PUBLIC_URL` را با این URL پر کن.
3. **Redeploy** (یا صبر کن تا auto-deploy بعد از تغییر env رخ دهد).
4. حالا ربات webhook را با URL درست setWebhook می‌کند.

---

## ۴) دامنه‌ی اختصاصی (اختیاری اما پیشنهادی)

برای لینک‌های تمیز (`https://app.masteryousef.com/sub/...`):

1. داشبورد اپ → **Settings** → **Domains** → **Add hostname**.
2. هاست را وارد کن (مثلا `app.masteryousef.com`).
3. cloady DNS records را نشان می‌دهد (CNAME برای subdomain، A/AAAA برای apex).
4. این records را در DNS provider دامنه‌ات اضافه کن.
5. صبر کن تا TLS صادر شود (status: `queued → pending → issued`).
6. `PUBLIC_URL` را به دامنه‌ی اختصاصی تغییر بده (مثلا `https://app.masteryousef.com`) و Redeploy.

---

## ۵) تست

### پنل مدیریت
- باز کن: `https://<your-url>/panel`
- وارد شو با `ADMIN_USER` / `ADMIN_PASS`.
- به تب «مدیریت کاربران» برو → یک کاربر بساز.
- دکمه‌ی «ساب» → QR + لینک اختصاصی.

### ساب کاربر
- صفحه‌ی GUI: `https://<your-url>/sub/<UUID>?view`
- لینک ساب (برای کلاینت‌ها): `https://<your-url>/sub/<UUID>`

### ربات تلگرام
- ربات را در تلگرام باز کن → `/start`.
- اگر کاربری با `tg_id` خودت ساخته باشی، `/sub` کانفیگ‌ها + QR را می‌دهد.
- دستورات ادمین: `/users`, `/stats`, `/adduser`, ...

### اتصال واقعی
- لینک ساب را در v2rayNG / Hiddify / Streisand به‌عنوان Subscription URL اضافه کن.
- یک کانفیگ VLESS/Trojan را انتخاب و Connect کن.
- ترافیک واقعی از Worker Node.js شما عبور می‌کند و در پنل ادمین (تب «آمار مصرف») ثبت می‌شود.

---

## ۶) عیب‌یابی

| مشکل | راه‌حل |
|---|---|
| `Database schema OK` نبود | `DATABASE_URL` را چک کن؛ مطمئن شو PostgreSQL لایو است. |
| پنل 401 می‌دهد | `ADMIN_PASS` درست set شده؟ کوکی‌ها پاک کن و دوباره ورود کن. |
| ربات پاسخ نمی‌دهد | `BOT_MODE=webhook` و `PUBLIC_URL` درست؟ لاگ اپ را ببین. اگر نه، `BOT_MODE=poll` بگذار. |
| اتصال پروکسی کار نمی‌کند | منطقه (region) اپ با محل کلاینت مناسب است؟ نود تمیز در «مدیریت سرورها» اضافه کن. |
| `Cannot find module 'ws'` | Build command درست اجرا شد؟ `npm install` را در build بگذار. |

---

## ۷) بکاپ و بازیابی

- **بکاپ**: پنل ادمین → دکمه‌ی «💾 بکاپ» → فایل JSON دانلود می‌شود.
- **بازیابی**: دکمه‌ی «♻️ بازیابی» → فایل JSON را انتخاب کن.
- سازگار با بکاپ‌های قدیمی `PhantomVault` و `MF-Panel`.

---

## ۸) مدیریت هزینه

- منابع پیش‌فرض (`cloady.json`): 0.5 CPU, 512MB RAM — برای شروع کافی.
- اگر کاربران زیاد شدند، در داشبورد cloady منابع را scale کن.
- PostgreSQL starter plan برای صدها کاربر کافی است.

---

👑 **WOLF EMPIRE — SUB ULTIMATE** · ساخته شده توسط MASTER YOUSEF 🐺🔥
