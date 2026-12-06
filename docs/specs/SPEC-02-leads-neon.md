# SPEC-02 Leads no Neon

Status: implementada.

## Regras

- Tabela `leads` (id uuid, name, phone, segment, instagram?, message?, created_at) em `drizzle/schema.ts`.
- `submitLead` valida com `leadSchema` e grava com `insertLead` (campos opcionais vazios viram NULL).
- Conexão por `DATABASE_URL` (Neon HTTP); ausente → erro claro, sem gravar.
- Comportamento do formulário inalterado: confirmação na página.

- Dev Container: Postgres local no compose (`db`); a `DATABASE_URL` do container aponta para ele e o Neon fica só em produção. Hosts `*.neon.tech` usam o driver HTTP; os demais, `pg`.

## Aceite

`src/test/leads.test.ts` passa; com `DATABASE_URL` real, enviar `/contato` cria uma linha em `leads`.
