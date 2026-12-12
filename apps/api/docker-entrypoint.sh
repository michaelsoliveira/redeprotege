#!/bin/sh
set -e

echo "[api] running prisma migrate deploy..."
npx prisma migrate deploy

if [ "$RUN_SEED_ON_BOOT" = "true" ]; then
  echo "[api] seeding database..."
  npx prisma db seed || echo "[api] seed skipped/failed (likely already seeded)"
fi

echo "[api] starting server..."
exec node dist/main.js
