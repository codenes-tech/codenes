# Codenes

Site da Codenes: landing única com serviços (landing pages, sites institucionais, cardápio digital, catálogo de produtos e modelo de oficina), preços, FAQ e formulário de contato que grava leads no Neon. Stack: TanStack Start (SSR) + React 19 + Tailwind 4, publicado em Cloudflare Workers.

## Como instalar e rodar

```sh
make env-example   # cria .docker/.env (preencha DATABASE_URL)
make docker-dev    # Vite em http://localhost:5181 (ou "Reopen in Container")
make docker-dev-down  # para o ambiente de dev
```

`make help` lista todos os alvos.

## Como testar

```sh
make ci            # lint + testes com coverage + build
```

Postgres local de teste sobe no Dev Container (porta 5434 no host).

## Deploy

Push em `master` roda lint, testes e build e publica o Worker `codenes` pelo GitHub Actions. Secrets do repositório: `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID` e `DATABASE_URL` (Neon, pooling), que o deploy envia ao Worker.

Antes de publicar, o deploy roda `drizzle-kit migrate` com o `DATABASE_URL` do secret, aplicando as migrations no Neon de produção (inclusive `0001_consent_lgpd`).

## Estrutura de pastas

- `src/routes/`: páginas (`index` é a landing única; `privacidade` renderiza o rascunho da política).
- `src/content/`: textos e preços (`pt.ts`).
- `src/lib/`: servidor do formulário (`leads.server.ts`, `leads.functions.ts`), rate limit e markdown.
- `src/domain/`: regras de negócio puras (ex.: `whatsapp.ts`).
- `drizzle/`: schema e migrations do Neon.
- `docs/`: specs (`docs/specs`), sprints, `estado-atual.md`, `roadmap.md`, `legal/` (política e checklist LGPD, em rascunho).
- `TASKS.md`: fila de tarefas e pendências.
- `CHANGELOG` em `docs/CHANGELOG.md`.
