# Estado atual do projeto

Última atualização: 2026-12-06 (landing única aprovada com ressalvas pelo Tuco).

## Produto

Landing única em `/` (SPEC-04): serviços (landing pages, sites institucionais, cardápio digital, catálogo de produtos, modelo de oficina), preços, sobre, FAQ e contato com captação de leads. Tema claro/escuro.

- Preços propostos pelo Nico (pesquisa de Fortaleza): ainda a confirmar pelo dono.
- Formulário com aceite LGPD no servidor. Página `/privacidade` em rascunho.
- Não commitado: as mudanças estão só na pasta de trabalho. Commit, push em `master` e domínio `codenes.com.br` aguardam ordem do dono.

## Governança

- Specs em `docs/specs` (SPEC-00 a SPEC-04). Toda alteração atualiza a spec no mesmo trabalho.
- Skills em `.claude/skills` (`.cursor/skills` é link).
- Fila e pendências em `TASKS.md`.

## Infra

- Sem Lovable e sem Supabase. Leads no Neon (Drizzle).
- Dev Container e compose dev em `.docker/`; prod local com `compose.prod.yaml`.
- CI: `developer.yml` (branches ≠ master) e `deploy.yml` (master → Cloudflare).

## Pendências antes do deploy e da divulgação

- Rodar a migration `0001_consent_lgpd` no Neon antes do deploy.
- Cloudflare Rate Limiting ou Turnstile antes de divulgar (o limite atual é só barreira básica por instância).
- Dono: definir `DATABASE_URL` (Worker e `.docker/.env`), secrets do GitHub, preencher CNPJ/MEI, e-mail e prazos da política; advogado revisa a política.
- Confirmar preços e a regra de "sem fidelidade" para sites (contratos específicos podem ter fidelidade).

## Fora deste repositório

Portfólio e projetos de laboratório: `portfolio.codenes.com.br`, repositório próprio.
