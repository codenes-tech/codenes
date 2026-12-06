# Arquitetura

## Stack

React 19, TanStack Start (SSR) + TanStack Router, Vite, Tailwind 4, shadcn/ui, zod, Drizzle ORM + Neon (HTTP), Vitest, Cloudflare Workers.

## Fluxo do formulário de contato

1. `src/routes/contato.tsx` valida com `leadSchema` (`src/domain/whatsapp.ts`).
2. A server function `submitLead` (`src/lib/leads.functions.ts`) valida de novo no servidor.
3. `insertLead` (`src/lib/leads.server.ts`) grava em `leads` via `getDb()` (`src/lib/db.server.ts`: host `*.neon.tech` usa `@neondatabase/serverless` + `drizzle-orm/neon-http`; qualquer outro usa `pg` + `drizzle-orm/node-postgres`).
4. A página mostra a confirmação; não há redirecionamento.

Esquema em `drizzle/schema.ts`; migrations em `drizzle/migrations` (`npm run db:generate`, `npm run db:migrate` com `DATABASE_URL`).

## Build e deploy

- `vite.config.ts`: Tailwind, tsconfig paths, `tanstackStart` (entrada do servidor em `src/server.ts`), React e, no build, `nitro` com preset `cloudflare-module`.
- O build gera `.output/server` (Worker) e `.output/public`, mais `.output/server/wrangler.json` mesclado de `wrangler.jsonc`.
- Produção: Worker `codenes`, publicado por `.github/workflows/deploy.yml` a cada push em `master`.

## Ambientes locais

| Ambiente                      | Comando            | Porta |
| ----------------------------- | ------------------ | ----- |
| Vite (host ou Dev Container)  | `make dev`         | 5181  |
| Compose dev (hot reload)      | `make docker-dev`  | 5181  |
| Prod local (workerd/Wrangler) | `make docker-prod` | 8791  |

## Banco local

O compose dev sobe `db` (Postgres 17, volume `pgdata`) e injeta `DATABASE_URL=postgres://codenes:codenes@db:5432/codenes` no `app`. `postCreateCommand` aplica as migrations (`.devcontainer/migrate-db.sh`). No host, o banco fica em `localhost:5434` (`make db-psql` abre o psql; `make db-migrate` reaplica).
