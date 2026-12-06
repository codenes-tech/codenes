# Segurança

## Superfície

Site público com um endpoint de escrita: `submitLead` (POST, protegido por CSRF do TanStack Start, entrada validada com zod). Sem login, sem leitura pública de dados.

## Regras

- `DATABASE_URL` só em secret (Worker, GitHub, `.docker/.env` ignorado pelo git).
- Banco acessado apenas em `*.server.ts`; a role usada na `DATABASE_URL` deve ter só `INSERT` em `leads` para o site.
- Workflows com `permissions: contents: read`.
- Pendente: cabeçalhos de segurança/CSP (o Recorta34 tem em `src/server.ts`); avaliar numa spec própria, pois a página carrega fontes do Google Fonts.
