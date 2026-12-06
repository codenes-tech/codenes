#!/usr/bin/env bash
# Aplica as migrations do Drizzle no banco apontado por DATABASE_URL (Postgres local no Dev Container).
set -euo pipefail

cd "$(dirname "$0")/.."
if [ -z "${DATABASE_URL:-}" ]; then
  echo "migrate-db: DATABASE_URL vazia, nada a fazer." >&2
  exit 0
fi
npx drizzle-kit migrate
