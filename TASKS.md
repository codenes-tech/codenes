# Tarefas

Responsáveis: Zeca (implementa), Tuco (valida), Pipa (design), Nico (preços), Lalo (LGPD), Dudo (marketing), Dono (decisões e dados).

## Na fila

- [ ] **Criar `contato@codenes.com.br`** com Cloudflare Email Routing (destino: Gmail novo; confirmar o e-mail de verificação) e, se quiser responder como o domínio, "Enviar e-mail como" com senha de app. Responsável: Dono. Pronto: teste de envio de fora chega no Gmail. Fazer antes de divulgar o site.
- [ ] **Trocar o domínio `codenes.com.br` para o Worker** (apagar os A antigos e ligar o domínio). Responsável: Dono, por ordem. Ainda aponta para o Lovable.
- [ ] **Envio de ofertas:** o site só guarda o consentimento. Antes de mandar qualquer mensagem, definir a ferramenta e atualizar a política. Responsável: Dono e Lalo.

- [ ] **Revisão da política de privacidade (Lalo listou):** e-mail de contato, região do Neon, linha de troca ao abrir CNPJ ou MEI, retenção de 12 meses e resposta em 15 dias (sugestões), se o CPF será publicado, lista de cookies e fontes do Google, e revisão por advogado. Responsável: Dono. Pronto: campos `[PREENCHER]` removidos e parecer do advogado.
- [ ] **Aceite do formulário:** linkar `/privacidade` e subir `CONSENT_VERSION` quando o texto mudar. Responsável: Zeca.
- [ ] **Assistente, painel sobre o formulário no mobile:** o painel pode cobrir o formulário em 390 px se aberto com ele à vista. Ideia: recolher ao chegar em `#contato`. Responsável: Zeca, se o dono aprovar.
- [ ] **Assistente, texto do primeiro marcador:** mostra `[PREENCHER: ...]` literal. Responsável: Lalo.

- [x] **Pendências do Lalo assumidas pelo dono** (`docs/legal/alegacoes-publicitarias.md`): prazo de 7 dias, regra de fidelidade e cancelamento, comissão por pedido, marcas exibidas e política de privacidade com campos em branco. O dono decidiu publicar assumindo esses pontos, em 2026-12-06. Ainda a resolver depois: preencher CNPJ/MEI, e-mail e prazos da política, e linkar a política no aceite do formulário. Responsável: Dono e Zeca.
- [ ] **Balão e formulário:** o botão "Quero esse" ainda não preenche o serviço escolhido. Responsável: Zeca.

- [ ] **Criar modelos de cardápio e catálogo** e passar as URLs para o campo `modelUrl` em `src/content/pt.ts`. Responsável: Dono (criar), Zeca (preencher). Pronto: "Ver modelo" aponta para os dois modelos. Institucional e oficina seguem sem link.
- [ ] **Gerar 4 imagens** (landing-pages, oficina, sites-institucionais, hero/og:image). Responsável: Pipa ou Dono. Pronto: arquivos em `public/` e og:image apontando para o hero.
- [ ] **Prints reais para provas** da seção de provas. Responsável: Dono. Pronto: itens com `published: true` em `src/content/pt.ts`.
- [ ] **Dados da política de privacidade**: CNPJ/MEI, e-mail, prazos. Responsável: Dono. Pronto: placeholders removidos de `docs/legal/politica-de-privacidade.md`.
- [ ] **Revisão jurídica** da política e do checklist LGPD. Responsável: Lalo + advogado. Pronto: parecer registrado em `docs/legal/`.
- [ ] **Regra de "sem fidelidade"** escrita no site. Responsável: Dono (confirmar), Zeca (texto). Pronto: confirmado pelo dono; contratos específicos ficam de fora da regra.
- [ ] **Confirmar preços** propostos pelo Nico. Responsável: Dono. Pronto: valores aprovados em `src/content/pt.ts`.

## Em andamento

- Nenhuma tarefa de código em andamento.

## Em revisão (Tuco)

- Nenhuma.

## Travado (só o dono destrava)

- [ ] **Migration `0001_consent_lgpd` no Neon** antes do deploy. Responsável: Dono ou Zeca com a `DATABASE_URL` de produção.
- [ ] **Rate Limiting ou Turnstile na Cloudflare** antes de divulgar. Responsável: Zeca com acesso ao painel.
- [ ] **Commit e push em `master`** (dispara deploy). Só com ordem do dono.
- [ ] **Custom domain `codenes.com.br`** no Worker `codenes`. Só com ordem do dono e acesso à conta Cloudflare.

## Concluídas

- [x] Rodada de correções: tema, logo, voltar ao topo, WhatsApp com pulso, grid de Serviços, modelos `/modelos/*`, aba Clientes e texto do Sobre. Tuco aprovou, 2026-12-06.
- [x] Spec v3 (preços uma vez, foto do Sobre, "sem fidelidade", migrate no deploy). Aprovada pelo Tuco, 2026-12-06.
- [x] Commit e push para `master` autorizados pelo dono, 2026-12-06 (dispara o deploy).
- [x] Landing única em `/` com 8 seções (SPEC-04). Aprovada pelo Tuco com ressalvas, 2026-12-06.
- [x] Aceite LGPD no servidor, honeypot, limite de envios, corpo limitado e erros sem dados pessoais. Tuco validou.
- [x] Página `/privacidade` em rascunho com aviso visível. Tuco validou.
- [x] Contraste, skip-link e foco visível verificados. Tuco validou.
- [x] `drizzle-orm` 0.45.4 e `zod` 4.6.7; `npm audit --omit=dev` sem vulnerabilidades.
- [x] Favicon e logo (SPEC-03).
- [x] Leads no Neon via Drizzle (SPEC-02).
- [x] Infra: Dev Container, Docker, CI/CD (SPEC-01).
- [x] Retrato do site atual (SPEC-00).
- [x] Pesquisa de preços (Nico), para revisão do dono.
