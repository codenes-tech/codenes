# SPEC-01 Infra: Dev Container, Docker e CI/CD

Status: implementada.

Padroniza o projeto com o Recorta34 e o In-House Bank e remove a dependência da Lovable.

## Regras

- npm (`package-lock.json`); Node 22 em Docker e CI.
- `vite.config.ts` próprio; build com nitro `cloudflare-module`; Worker `codenes` em `wrangler.jsonc`.
- Dev Container usa `.docker/docker-compose.dev.yaml` (Vite em 5181); prod local com `Dockerfile` + `compose.prod.yaml` (8791).
- `developer.yml` em branches ≠ master (lint → coverage → build); `deploy.yml` em master (→ Cloudflare). Secrets: `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`.
- Skills em `.claude/skills`, `.cursor/skills` como link; `AGENTS.md` canônico, `CLAUDE.md` o importa.

## Aceite

`make ci` passa; `npx wrangler deploy --dry-run` aceita o bundle; nenhuma referência à Lovable ou ao Supabase no repositório.
