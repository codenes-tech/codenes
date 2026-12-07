# Changelog

Marcos do produto Codenes.

## [Unreleased]

### Adicionado

- Avatar de robô no cabeçalho do assistente de mensagem (a foto do dono fica só no Sobre).
- Opt-in separado de ofertas no formulário: caixa desmarcada e opcional. Grava consentimento, data e versão (migration `0002_oferta_opt_in`, só aditiva). Não há envio de ofertas ainda.
- Fontes Figtree e Syne servidas do próprio site. Nenhuma requisição ao Google Fonts.
- Contato na política: `contato@codenes.com.br` (ainda a criar com Cloudflare Email Routing).

- Assistente de mensagem no botão do WhatsApp: roteiro fixo, sem IA e sem gravar nada. Pergunta serviço, nome e negócio (opcional) e abre o WhatsApp com a mensagem pronta. Fecha com X ou Esc.
- Política de privacidade completa, com seção de cookies e armazenamento local (tema, balão, `sidebar_state`, Google Fonts). Campos ainda em `[PREENCHER]`, em rascunho.

- Balão do WhatsApp no canto do botão flutuante, após ~6 s na página, com opção de fechar (60 dias, sem voltar). Abre o WhatsApp com mensagem pronta.
- Card "Site para barbearia" e opção no formulário. Preço "Consulte" até o dono indicar valor.
- Seção de serviços com 6 cards em 2 colunas (barbearia e oficina incluídas).
- Mensalidade junto ao preço em cada serviço (ex.: "+ R$ 59/mês"; cardápio "R$ 300 + R$ 49/mês").
- Relatório de alegações publicitárias em `docs/legal/alegacoes-publicitarias.md` (Lalo).

### Removido

- Link de WhatsApp no rodapé.
- Link "Ver modelo" dos serviços (o campo `modelUrl` continua disponível).

### Alterado (rodada 221)

- CTAs de orçamento levam a `#contato`; WhatsApp só no formulário e no botão flutuante.
- Seção "Projetos no ar" renomeada para "Soluções no ar".
- Legenda da foto do Sobre sem a cidade.

- Aba "Clientes" (antes da seção Preços) com In-House Bank e InseminaAI, cada um com descrição e status.
- Slider de tela cheia no hero com as 3 fotos (setas, bolinhas, 6 s; sem autoplay com `prefers-reduced-motion`) e "Atendemos todo o Brasil".
- Logos de In-House Bank e InseminaAI na seção "Projetos no ar", com "Ver ao vivo" (respondem 200).
- Campo `modelUrl` opcional por serviço: "Ver modelo" só aparece onde houver URL. Hoje só Landing pages (In-House Bank).
- `og:image` e `twitter:image` em `public/og-image.jpg` (1200×630).
- Botão de WhatsApp flutuante com pulso suave (desativado com `prefers-reduced-motion`).
- Seta "Voltar ao topo" ao rolar a página.
- Imagens `sites-institucionais.jpg` e `landing-pages.jpg` (nova versão) nos cards de serviço.

### Corrigido

- Ao abrir `/` o site voltava para a seção Sobre, por causa da posição de rolagem guardada na aba. Agora abrir ou recarregar sem `#` começa no topo.
- Ícone antigo (Lovable) em cache: links de favicon com `?v=2`.
- Botão de tema claro/escuro que não respondia, por módulo antigo no servidor de dev. Agora alterna e persiste.
- Clique na logo, que agora rola ao topo em vez de descer.
- Grid de Serviços em 2×2, sem buraco, com cards de mesma altura. Oficina fica em linha própria.

### Alterado (rodada atual)

- Serviços sem imagem: cards só com texto, em grid 2×2 sem buraco; oficina em linha própria.
- WhatsApp em laranja em todos os CTAs; sem verde. Botão flutuante com pulso suave.
- Rotas `/modelos/*` e o conteúdo mockado removidos (agora 404).
- Seção de clientes renomeada para "Projetos no ar", porque os dois projetos são do próprio dono.

- Texto da seção Sobre abre com "A Codenes é de Limoeiro do Norte, no Ceará" e a ideia de inovar pequenos e médios negócios.
- Preços: o catálogo segue em "a partir de R$ 1.500"; R$ 300 é a implantação do cardápio.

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
