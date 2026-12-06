# Changelog

Marcos do produto Codenes.

## [Unreleased]

### Adicionado

- Landing única em `/` com 8 seções e serviços em cards, preços propostos (a confirmar pelo dono) e formulário curto (SPEC-04).
- Aceite LGPD no servidor, com data e versão gravadas em `leads` (migration `0001_consent_lgpd`).
- Anti-spam no formulário: campo-isca oculto, limite de 5 envios por IP a cada 10 minutos (em memória) e corpo limitado a 4 KB.
- Página `/privacidade` com a política em rascunho e aviso visível.
- Skip-link e foco visível; redirects 301 de `/servicos`, `/sobre`, `/faq` e `/contato` para âncoras da landing.
- Postgres local no Dev Container para testes, com migrations automáticas e `make db-migrate`/`make db-psql` (SPEC-02).
- Dev Container, Docker, Makefile, workflows `developer` e `deploy`, dependabot, docs e skills no padrão do Recorta34 (SPEC-01).

### Alterado

- Spec v3: preços aparecem uma vez, só na seção Preços; cards só com CTA; FAQ leva para `#precos`.
- Frase "Sites sem fidelidade; contratos específicos podem ter condições próprias." junto aos preços.
- Seção Sobre com foto (WebP 4:5) e hero citando Limoeiro do Norte e o Ceará.
- Deploy roda `drizzle-kit migrate` antes de publicar, aplicando `0001_consent_lgpd` no Neon.
- Barbearia removida do catálogo de serviços.
- `drizzle-orm` 0.45.4 e `zod` 4.6.7 (advisories de segurança; `npm audit --omit=dev` sem vulnerabilidades).
- Campo `instagram` removido do formulário (coluna mantida no banco, sem uso).
- Projeto desacoplado da Lovable: `vite.config.ts` próprio, npm, build Nitro para Cloudflare Workers (SPEC-01).
- Leads passam do Supabase para o Neon via Drizzle; `submitLead` mantém o mesmo contrato (SPEC-02).
- Favicon próprio (quadrado laranja) no lugar do ícone da Lovable (SPEC-03).
