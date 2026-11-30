-- ============================================================================
--  MASTER YOUSEF WOLF EMPIRE — PostgreSQL schema  👑🐺🔥
--  Idempotent: safe to run multiple times. src/migrate.js runs this on boot.
-- ----------------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS users (
  id          UUID PRIMARY KEY,
  name        TEXT NOT NULL DEFAULT 'user',
  on          BOOLEAN NOT NULL DEFAULT TRUE,
  exp         BIGINT NOT NULL DEFAULT 0,        -- epoch ms; 0 = unlimited
  created     BIGINT NOT NULL DEFAULT 0,
  quota       BIGINT NOT NULL DEFAULT 0,        -- bytes; 0 = unlimited
  -- NEW v2 features:
  multi_device BOOLEAN NOT NULL DEFAULT TRUE,   -- allow multiple concurrent connections
  auto_renew   BOOLEAN NOT NULL DEFAULT FALSE,  -- auto-extend on expiry (referral credits)
  tg_id        BIGINT,                          -- linked Telegram user (nullable)
  note         TEXT DEFAULT '',
  referrer     UUID REFERENCES users(id) ON DELETE SET NULL
);
CREATE INDEX IF NOT EXISTS idx_users_tg ON users(tg_id) WHERE tg_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_users_exp ON users(exp);

CREATE TABLE IF NOT EXISTS nodes (
  tag        TEXT PRIMARY KEY,
  address    TEXT NOT NULL DEFAULT '',
  port       INTEGER NOT NULL DEFAULT 443,
  proxyip    TEXT NOT NULL DEFAULT '',
  created    BIGINT NOT NULL DEFAULT 0
);

-- Daily usage buckets (one row per user per day)
CREATE TABLE IF NOT EXISTS usage (
  day   DATE NOT NULL,
  uid   UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  up    BIGINT NOT NULL DEFAULT 0,
  dn    BIGINT NOT NULL DEFAULT 0,
  PRIMARY KEY (day, uid)
);
CREATE INDEX IF NOT EXISTS idx_usage_uid ON usage(uid);

-- Per-user live session log (active connections) — for multi-device tracking
CREATE TABLE IF NOT EXISTS sessions (
  id      BIGSERIAL PRIMARY KEY,
  uid     UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  proto   TEXT NOT NULL,
  peer    TEXT NOT NULL DEFAULT '',
  started BIGINT NOT NULL DEFAULT 0,
  up      BIGINT NOT NULL DEFAULT 0,
  dn      BIGINT NOT NULL DEFAULT 0,
  live    BOOLEAN NOT NULL DEFAULT TRUE
);
CREATE INDEX IF NOT EXISTS idx_sessions_uid ON sessions(uid);
CREATE INDEX IF NOT EXISTS idx_sessions_live ON sessions(live) WHERE live = TRUE;

-- Referral credits (1 credit = 1 day extension)
CREATE TABLE IF NOT EXISTS referrals (
  id        BIGSERIAL PRIMARY KEY,
  referrer  UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  referred  UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  awarded   BOOLEAN NOT NULL DEFAULT FALSE,
  created   BIGINT NOT NULL DEFAULT 0,
  UNIQUE(referred)
);

-- Notification log (so we don't spam the same expiry warning twice)
CREATE TABLE IF NOT EXISTS notifications (
  id    BIGSERIAL PRIMARY KEY,
  uid   UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  kind  TEXT NOT NULL,        -- 'expiry_warn' | 'quota_warn' | 'renewed' | ...
  sent  BIGINT NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS idx_notif_uid_kind ON notifications(uid, kind);

-- Activity log (admin panel "گزارش‌ها")
CREATE TABLE IF NOT EXISTS activity (
  id    BIGSERIAL PRIMARY KEY,
  msg   TEXT NOT NULL,
  meta  TEXT DEFAULT '',
  t     BIGINT NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS idx_activity_t ON activity(t);

-- Settings key/value store (theme defaults, pricing, etc.)
CREATE TABLE IF NOT EXISTS settings (
  k TEXT PRIMARY KEY,
  v TEXT NOT NULL
);

INSERT INTO settings(k,v) VALUES
  ('plan_30d_price','150000'),
  ('plan_90d_price','380000'),
  ('plan_365d_price','990000'),
  ('plan_30d_quota','30'),
  ('plan_90d_quota','100'),
  ('plan_365d_quota','0'),
  ('referral_credit_days','3'),
  ('expiry_warn_days','3'),
  ('quota_warn_pct','90'),
  ('brand','MASTER YOUSEF WOLF EMPIRE')
ON CONFLICT (k) DO NOTHING;
