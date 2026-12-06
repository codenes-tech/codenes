# Codenes

Site de vendas da Codenes: landing pages, catálogos digitais, cardápios e sites para pequenas e médias empresas. Páginas: `/`, `/servicos`, `/servicos/$id`, `/sobre`, `/faq`, `/contato`. O formulário de contato grava o lead no Neon.

Leia `docs/principios.md` antes de qualquer tarefa. Estado atual em `docs/estado-atual.md`.

Specs em `docs/specs`. Sprints em `docs/sprints`. Arquitetura em `docs/arquitetura.md`.

Skills em `.claude/skills` (o mesmo conteúdo aparece em `.cursor/skills`, que é um link): escrever spec, revisar spec, implementar spec (teste antes do código e da refatoração) e planejar sprint.

Não inventar regra. Não alterar o design sem pedido. Não commit nem push sem pedido. Dúvida: perguntar.

Cada mudança de comportamento, UI ou fluxo atualiza a spec correspondente em `docs/specs` no mesmo trabalho, além de `docs/estado-atual.md` e `docs/CHANGELOG.md`.

Comandos: `make help` lista tudo; `make ci` roda lint, testes com coverage e build (o mesmo do GitHub Actions). Push em `master` faz deploy automático no Cloudflare.

## Regras da aplicação

- Textos públicos ficam em `src/content/pt.ts`, tipados por `src/content/types.ts`; assim um segundo idioma entra sem mexer nos componentes.
- Lógica pura (guarda de marca, mensagem de WhatsApp, telefone) fica em `src/domain/`, com testes em `src/test/`; testável sem React.
- O formulário valida com zod, grava em `public.leads` (Neon, via Drizzle) pela server function `submitLead` em `src/lib/leads.functions.ts` e mostra confirmação na própria página (sem redirecionar ao wa.me). Código de banco fica em `*.server.ts`; a string de conexão vem de `DATABASE_URL`, nunca no repositório.
- Tema: claro por padrão, classe `.dark` persistida no localStorage por script inline na raiz, para evitar flash.
- `src/routeTree.gen.ts` é gerado pelo TanStack Router: não editar à mão.
