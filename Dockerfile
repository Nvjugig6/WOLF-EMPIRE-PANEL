# ============================================================================
#  MASTER YOUSEF WOLF EMPIRE — Dockerfile for cloady.com / any PaaS / VPS  👑🐺🔥
#  Multi-stage: builds nothing (pure Node), runs the app on port $PORT.
# ----------------------------------------------------------------------------
FROM node:20-slim

# cloady (and most PaaS) inject PORT via env. We listen on it in server.js.
ENV NODE_ENV=production
WORKDIR /app

# Install deps first (cached layer)
COPY package.json package-lock.json* ./
RUN npm install --omit=dev --no-audit --no-fund

# App source
COPY . .

# DB schema auto-migrates on first boot (src/migrate.js is idempotent).

EXPOSE 8080
CMD ["node", "src/server.js"]
