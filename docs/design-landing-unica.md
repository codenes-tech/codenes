# Design: landing page única (Pipa → Zeca) — v4

## v4 (feedback do dono, 06/12): PREVALECE sobre tudo abaixo
Princípio: **fotos só no hero**; o resto do site é limpo, tipográfico e com poucos botões.

1. **Hero = slider de tela cheia** (spec v3.1), no lugar da colagem notebook+celular. 3 slides: `src/assets/hero/hero-cardapio.jpg`, `hero-oficina.jpg`, `hero-catalogo.jpg`. Degradê escuro à esquerda, H1 e CTAs fixos, setas e bolinhas, troca a cada 6 s, pausa no hover/foco, sem autoplay em `prefers-reduced-motion`. Remover a colagem atual.
2. **Serviços sem imagem.** Remover as fotos dos cards (`service-images.ts` e `src/assets/services/*` deixam de ser usados no site). Card só tipográfico: número "01", ícone lucide (`LayoutTemplate`, `Building2`, `UtensilsCrossed`, `ShoppingBag`), nome, tagline, 3 bullets, link "Ver modelo →". Grid 2×2, mesma altura, fundo `ink`, borda `ink-foreground/15`. Sem botão "Pedir orçamento" em cada card (ver item 6).
3. **Oficina sai** da seção Serviços (a linha "Sites para oficinas" e o selo "Modelo pronto"). Interpretei "essa parte que tem a empresa, pode remover" como essa linha; se era outra coisa, o dono avisa. O `hero-oficina.jpg` pode ficar como 3º slide, já que mostra um segmento atendido.
4. **Clientes/projetos com logo.**
   - Título: "Projetos no ar" (não "Clientes", enquanto forem projetos próprios) e subtítulo sem "Quem já confia".
   - Card com logo 48×48 à esquerda do nome: `src/assets/projects/inhousebank.svg` (IH, azul) e `src/assets/projects/inseminaai.svg` (boi, verde). Já copiei os dois dos repositórios.
   - Mantém o texto atual, segmento, selo de status e, quando o dono passar, o link "Ver ao vivo". InHouseBank: https://inhousebank.codenes.com.br; InseminaAI: https://inseminaai.codenes.com.br (as URLs vêm do portfolio).
5. **Modelos internos saem.** Remover `/modelos/*`, `modelos.ts`, os cards "Modelos de demonstração" e todos os "Ver modelo" que apontavam para elas (o dono achou feio e a fonte do site oficial não combina). O dono vai criar os modelos por fora, em projetos separados. Enquanto isso, "Ver modelo" nos serviços funciona assim:
   - **Landing pages** → abre o InHouseBank ao vivo (nova aba, `rel="noopener noreferrer"`).
   - **Cardápio digital** e **Catálogo de produtos** → sem link por enquanto; mostrar o selo "Modelo em breve" (sem botão). Quando o dono tiver a URL, é só preencher `modelUrl` em `pt.ts`.
   - **Sites institucionais** → sem link e sem selo, até existir modelo.
   - Campo `modelUrl?: string` em cada serviço; se vazio, o link some. Redirecionar `/modelos/*` para `/#servicos` (301).
6. **Menos WhatsApp, e nunca verde.**
   - Cor do WhatsApp em todo o site: **laranja `primary`** (com ícone branco). Sai o verde `#25D366` do botão flutuante, do rodapé e do CTA final.
   - Máximo de 4 pontos: header "Orçamento", hero (CTA primário), 1 CTA no fim de Serviços, e o botão flutuante (que também cobre o rodapé). Remover o CTA repetido do rodapé e dos cards.
   - Flutuante: 56px, laranja, com pulso suave; a seta "voltar ao topo" fica acima dele em cinza/escuro.
7. **Foto do hero antiga** (colagem) e `landing-pages.jpg` / `sites-institucionais.jpg` / `catalogo-produtos.jpg` etc.: sem uso. Não gerar mais imagens de serviço.

### Lista curta para o Zeca (v4)
1. Hero: slider de tela cheia com as 3 fotos; remover a colagem; texto "Atendemos todo o Brasil" no eyebrow.
2. Serviços: cards sem imagem, com ícone e número; remover oficina e `service-images.ts`.
3. Clientes: título "Projetos no ar"; logos de `src/assets/projects/`.
4. Remover `/modelos/*`, `modelos.ts` e cards de demonstração; criar `modelUrl` por serviço (landing → InHouseBank; cardápio/catálogo → "Modelo em breve"); redirect 301 de `/modelos/*`.
5. WhatsApp em laranja em todo o site; reduzir a 4 pontos; manter pulso no flutuante.
6. Rodar lint, testes e build; conferir desktop e 390px; sem commit antes do Tuco validar.


## v3: o que muda (vale sobre o texto abaixo)
**Pedido do dono:** menos valores no site; valores aparecem **uma vez só**.

1. **Preço só na seção `precos`.** Sai de: cards de serviço, FAQ ("Quanto custa?"), hero, provas, meta description e qualquer outro texto. Cards de serviço ficam só com CTA ("Pedir orçamento"). A pergunta "Quanto custa?" do FAQ responde sem número: "Depende do serviço. Veja a seção Preços ou peça um orçamento grátis no WhatsApp." com link para `#precos`.
2. **Seção `precos` enxuta:** 1 linha por serviço, "a partir de R$ X", sem lista de recursos e sem repetir o plano mensal em cada linha. O plano mensal vira **1 frase** única abaixo ("Hospedagem, ajustes e suporte a partir de R$ 49/mês, opcional"), usando o menor valor do Nico. O dono confirma os números antes do deploy.
3. **Por que só ali:** 3 das 4 agências brasileiras que olhei (UpSites, EssenceWeb, Válvula) não mostram preço na home e levam para "pedir proposta". Isso evita comparar com concorrente e vira conversa no WhatsApp. Como o dono quer ser justo e transparente, mantemos uma referência única ("a partir de"), no ponto em que o visitante já decidiu o que quer.
4. **Sobre: manter a foto.** `foto_nunes.jpg` é foto real, retrato de estúdio, boa luz, fundo cinza neutro, boa resolução. Para negócio local de uma pessoa só, rosto gera confiança (o texto diz "você fala com quem faz"). Ajustes: recorte 4:5 com o rosto no terço superior; ≤ 120 KB (WebP); `alt="Wesley Nunes, fundador da Codenes"`; legenda com nome, função e cidade. Fundo cinza escuro combina com a seção `ink`; usar bloco `ink` na seção Sobre, não `secondary`.
5. **Menos "página de preço", mais "página de confiança".** Seção Provas sobe antes de Preços (já está), e o CTA de WhatsApp aparece logo depois de Preços.

### Referências (conferidas em 06/12/2026 pelo HTML público)
| Site | O que copiar |
|---|---|
| [UpSites](https://www.upsites.com.br) | Sequência clara: serviço → "Como contratar" → portfólio → processo → tipos de site → depoimentos → "o que você recebe". Home sem preço, CTA para proposta. |
| [EssenceWeb Studio](https://essenceweb.com.br) | H1 que cita a cidade e o público; frase de dor logo na 1ª dobra ("seu cliente decide se confia em você em segundos"); "últimos projetos" cedo; modelos por segmento; "6 razões" para ter site. Sem preço. |
| [Estratega](https://estratega.com.br) | Títulos como promessa curta ("Negócios bons não deveriam parecer menores do que são"); processo em 2 passos ("entendemos o gargalo, depois colocamos em operação"); poucos blocos, muito espaço em branco. |
| [Válvula](https://www.valvula.com.br) | Seção "como fazemos" com 3 pilares curtos (tecnologia, experiência, métricas) e **rostos da equipe** na página, reforçando a decisão de manter a foto. Sem preço. |
| [Rafael Fraga (Behance)](https://www.behance.net/rafaelfraga) | Freelancer solo mostrando casos em imagem grande, sem texto longo. Copiar: prova visual antes de explicar. |
| [Daniel M Designer (Behance)](https://www.behance.net/danielmdesigner) | Freelancer focado em conversão: usa números e foco em resultado no resumo. Copiar: 1 frase de resultado por projeto. |

Limites: li só o HTML público das 4 agências; não medi desempenho nem testei o mobile deles. As páginas do Behance vieram do resultado de busca e não abri. O que cito delas é a descrição do perfil.

### O que mais copiar (resumo)
- Dor do cliente na 1ª dobra, antes do serviço.
- Cidade/região no H1 ou no eyebrow ("Limoeiro do Norte e todo o Ceará").
- Mostrar o trabalho (provas/modelos) logo depois dos serviços.
- Menos blocos de texto; títulos curtos; um CTA por seção.

Objetivo: uma página só em `/`, no padrão do portfolio (nav por âncora, rolagem suave). O visitante entende a oferta, vê serviços, preço e provas, e chama no WhatsApp sem trocar de página.
Público: dono de pequeno negócio / MEI no Ceará, vindo do celular (Instagram, Google). Tom: direto, próximo, sem jargão.

## Serviços finais (5)
| id | Nome | Destaque | Preço |
|---|---|---|---|
| `landing-pages` | Landing pages | principal | a partir de R$ (Nico) |
| `sites-institucionais` | Sites institucionais | principal | a partir de R$ (Nico) |
| `cardapio-digital` | Cardápio digital | principal | a partir de R$ (Nico) |
| `catalogo-produtos` | Catálogo de produtos | principal | a partir de R$ (Nico) |
| `oficina` | Sites para oficina | secundário (modelo pronto) | a partir de R$ (Nico) |

Barbearia sai (conteúdo, imagem e rota). Renomear `catalogo-digital` → `catalogo-produtos` e criar `sites-institucionais` em `src/content/pt.ts` (+ tipos).

## Estrutura (ordem de rolagem)
| # | id | Conteúdo | Fundo |
|---|---|---|---|
| 1 | `inicio` | Hero (abaixo) | `background` |
| 2 | `servicos` | Grid de cards (abaixo) | `ink` |
| 3 | `como-funciona` | 3 passos + faixa "Ajustes por 7 dias incluídos" ao lado do CTA | `background` |
| 4 | `provas` | Projetos / modelos clicáveis (abaixo) | `secondary` |
| 5 | `precos` | Resumo de preços + plano mensal opcional (abaixo) | `background` |
| 6 | `sobre` | `pt.about` + `foto_nunes.jpg`, nome e cidade (Limoeiro do Norte, CE) | `secondary` |
| 7 | `faq` | `pt.faq` completo, acordeão | `background` |
| 8 | `contato` | Formulário curto (máx. 5 campos) + botão WhatsApp | `ink` |

## 1. Hero (mais forte)
- Desktop: 2 colunas (texto 55% / visual 45%). Mobile: texto, depois visual.
- Texto: eyebrow "Sites para pequenos negócios · Ceará"; H1 (`font-display`, até 5xl/6xl): "Site bonito que não vende é só despesa." Subtítulo de 1–2 linhas com o benefício: "Landing pages, sites e cardápios digitais com pedido no WhatsApp. Pronto em até 7 dias."
- CTAs: primário "Pedir orçamento no WhatsApp" (`btn-primary`, ícone WhatsApp), secundário "Ver serviços" (`#servicos`).
- Linha de confiança logo abaixo (3 itens com ícone, texto pequeno): "Pronto em até 7 dias", "Sem taxa por pedido", "Atendimento direto com quem faz".
- Visual: mockup de celular + notebook (imagem nova, ver lista) sobre bloco `secondary` com cantos `rounded-3xl`. Remover o wordmark gigante "Codenes." do hero (já está no header e disputa atenção com o H1).
- Hero ocupa no máx. `min-h-[calc(100svh-4rem)]`; o CTA tem de aparecer sem rolar no mobile.

## 2. Grid de serviços (limpo)
- Sem carrossel. Grid 1 / 2 / 3 colunas (mobile / tablet / desktop). 4 cards principais iguais; o card "oficina" fica numa linha própria abaixo, mais baixo (foto à esquerda, texto à direita), com selo "Modelo pronto".
- Card (`rounded-2xl`, borda `ink-foreground/15`): foto no topo 16:10 → nome (h3) → tagline (1 linha) → 3 bullets curtos (`includes`, só os 3 primeiros) → bloco de preço → botão.
- Bloco de preço: "a partir de" (texto pequeno, `ink-muted`) + "R$ {preco}" (`font-display`, 2xl, `primary`). Enquanto o valor não existir, mostrar "Consulte" sem quebrar o layout. Fonte do valor: campo `priceFrom?: number` e `priceNote?: string` (ex.: "pagamento único") em `pt.services`, preenchido com os números do Nico.
- Botão: "Pedir orçamento" → abre `https://wa.me/...?text=` com o serviço na mensagem ("Olá! Quero um orçamento de {serviço}"). Sem páginas `/servicos/$id`.
- Sem animação de hover além de leve `translate-y-[-2px]` e sombra.

## 3. CTAs de WhatsApp
- Header: botão "Orçamento" (WhatsApp) à direita; no mobile fica dentro do menu e também como botão flutuante.
- Botão flutuante mobile: 56px, canto inferior direito, verde WhatsApp `#25D366` com ícone branco, `aria-label="Falar no WhatsApp"`. Aparece depois do hero (não cobre o CTA do hero).
- Um CTA ao fim de cada seção (serviços, provas, preços, FAQ), todos com a mesma `WHATSAPP_QUICK_URL` + `?text=` coerente com a seção.
- Registrar clique em evento de analytics (`whatsapp_click` com `location`), a combinar com o Zeca.

## 4. Provas (espaço reservado)
- Enquanto não houver cliente real, usar **modelos clicáveis**: 2 a 3 cards "Veja um exemplo" (oficina, cardápio, landing) com print em moldura de navegador e link "Ver ao vivo".
- Cada card: print 16:10, nome do segmento, 1 linha do resultado ("Pedidos organizados no WhatsApp"), link.
- Depoimentos só quando `proof.published = true` e houver itens reais: card com aspas, nome, negócio, cidade, foto opcional. Sem depoimento inventado.
- Se nada estiver pronto no lançamento, esconder a seção inteira e o link do menu (não mostrar seção vazia).

## 5. Preços
- Tabela/cards enxutos, 1 linha por serviço: nome · "a partir de R$ X" · prazo · botão "Quero esse".
- Abaixo: bloco "Plano mensal (opcional)": hospedagem, ajustes e suporte, com "R$ X/mês" (valor do Nico) e texto de 2 linhas. Texto de apoio: "Sem taxa por pedido. Sem contrato de fidelidade." (só se for verdade; confirmar com o dono).
- Nota pequena: "Valor final depende do que o seu negócio precisa. O orçamento é grátis."

## 6. Header e navegação
- Links âncora: Serviços · Como funciona · Provas (se visível) · Preços · Sobre · FAQ. Botão "Orçamento" → WhatsApp.
- Sticky 64px, blur, toggle de tema. Link ativo por IntersectionObserver (sublinhado laranja).
- `html { scroll-behavior: smooth }`, `scroll-margin-top: 5rem`; respeitar `prefers-reduced-motion`.

## Imagens: auditoria e o que trocar
Estilo de referência (manter): foto realista, luz quente, laranja `#D9692B` como acento, dispositivo em primeiro plano, fundo desfocado. Formato único: 1600×1000 (16:10), JPG/WebP ≤ 150 KB, sem texto legível dentro da imagem.

| Arquivo atual | Situação | Ação |
|---|---|---|
| `landing-pages.jpg` | Bom estilo, mas o site no notebook está em inglês ("Build a healthier, happier you") e é de bem-estar | **Regerar**: notebook com landing em português, tema genérico de negócio local, sem texto legível |
| `catalogo-digital.jpg` | Bom, coerente com a paleta; barras cinza no lugar de texto, sem problema | **Manter** (renomear para `catalogo-produtos.jpg`) |
| `cardapio-digital.jpg` | Bom e apetitoso, nível do print aprovado | **Manter** |
| `oficina.jpg` | Boa qualidade, mas tem o letreiro em inglês ("Better Cars Happier Drivers") e a marca "Beta" na caixa de ferramentas (marca registrada) | **Regerar** sem letreiro e sem marca, ou cortar a imagem para tirar os dois |
| `barbearia.jpg` | Serviço removido | **Apagar** |
| — | Falta imagem para Sites institucionais | **Gerar**: notebook + celular mostrando site de empresa de serviços (equipe, serviços, contato), sem texto legível |
| — | Falta visual do hero | **Gerar**: celular e notebook lado a lado com um site/cardápio, mesma luz quente, espaço livre à esquerda |
| — | Falta prints das provas | **Capturar** prints reais dos modelos (oficina, cardápio, landing) quando estiverem no ar |
| `foto_nunes.jpg` | Usada em Sobre | Conferir recorte quadrado e peso (≤ 120 KB) |

Prompts-base para gerar (em inglês, para o gerador): "Realistic photo, warm natural light, wooden desk, laptop and smartphone showing a clean modern website, orange accent #D9692B, shallow depth of field, no readable text, 16:10". Variar só o assunto: serviços/empresa local; oficina sem letreiros nem logos.

## Estados
- Formulário: padrão, enviando (botão desabilitado + spinner), sucesso (mensagem + botão WhatsApp), erro (mensagem abaixo do campo, mantendo o digitado). Campos: nome, WhatsApp, serviço (select com os 5), mensagem (opcional), aceite LGPD (checkbox + link da política; o Lalo revisa o texto).
- Imagens: `loading="lazy"` abaixo do hero (hero com `fetchpriority="high"`), `width/height` definidos, `srcset` 800/1600 se possível.
- Preço sem valor: mostrar "Consulte".

## Acessibilidade
- `<section aria-labelledby>`; um `<h1>` (hero); `<h2>` nas demais; `alt` descritivo em português em cada imagem.
- Foco visível; alvos de toque ≥ 44px; botão flutuante com `aria-label`.
- Contraste ≥ 4.5:1: conferir `ink-muted` sobre `ink` e texto branco sobre o verde `#25D366` (se falhar, usar `#128C7E`).
- Acordeão FAQ com `aria-expanded`.

## Responsivo
- Mobile first. Menu hambúrguer fecha ao clicar e rola até a âncora.
- Hero: 1 coluna; imagem abaixo do texto, `aspect-[4/3]`.
- Cards em 1 coluna com foto 16:10; preços no mesmo bloco, sem quebra estranha.
- Tablet 2 colunas; desktop 3 colunas com container `container-site`.

## Rotas e SEO
- `/` é a única página. Redirecionar 301: `/servicos`, `/servicos/*` → `/#servicos`; `/sobre` → `/#sobre`; `/faq` → `/#faq`; `/contato` → `/#contato`.
- Atualizar `sitemap.xml`, title/description da home, `og:image` (usar a imagem do hero), JSON-LD de `LocalBusiness` + `FAQPage`.

## v3.1: hero com slider grande + "todo o Brasil"
- **Slider de tela cheia** no hero, no lugar do mockup pequeno de notebook/celular. 3 slides (fotos novas em `src/assets/hero/`, 1536×864, JPG ~150 KB): `hero-cardapio.jpg` (cardápio digital), `hero-oficina.jpg` (site para oficina), `hero-catalogo.jpg` (catálogo/loja). As fotos antigas de serviços não entram no hero.
- Layout: imagem ocupa a largura toda (`min-h-[calc(100svh-4rem)]`, `object-cover`), com degradê escuro da esquerda para a direita (`from-ink/85 via-ink/50 to-transparent`) para o texto claro ficar legível. O texto fica no terço esquerdo (já há espaço livre nas 3 fotos). No mobile: imagem de fundo com degradê de baixo para cima e texto embaixo.
- Slide muda a cada 6 s, com setas, bolinhas e pausa ao passar o mouse/foco. Respeitar `prefers-reduced-motion` (sem autoplay). Só o 1º slide com `fetchpriority="high"`; os outros `loading="lazy"`. O H1 e os CTAs são fixos (não mudam por slide); só a imagem troca. Legenda pequena opcional no canto: "Cardápio digital", "Site para oficina", "Catálogo de produtos".
- `alt` em português por slide (ex.: "Cardápio digital aberto no celular em uma mesa de restaurante").
- **Todo o Brasil:** eyebrow passa a "Sites para pequenos negócios · Atendemos todo o Brasil". Limoeiro do Norte (CE) fica só em Sobre ("Somos de Limoeiro do Norte, no Ceará, e atendemos clientes de todo o Brasil, 100% online."). Ajustar também meta description, JSON-LD (`areaServed: "BR"`) e FAQ.
- `og:image`: usar `hero-cardapio.jpg` redimensionada para 1200×630.
- A foto da lojista com plantas (gerada antes) foi descartada pelo dono; não usar.

## v3.2: seção "Clientes e projetos" + 3 modelos de demonstração
Pedido do dono: mostrar In-House Bank e InseminaAI na aba de clientes/provas e criar modelos mockados de landing page, cardápio digital e catálogo.

**Seção `provas` (renomear o título para "Clientes e projetos"; menu: "Projetos")**
- Passa a `published: true`. Sem depoimentos inventados: só projetos reais, com link ao vivo.
- Grid de cards 16:10 (3 colunas desktop, 1 mobile), mesmo estilo dos cards de serviço, fundo `secondary`.
- Ordem: 1) InHouseBank, 2) InseminaAI, 3 a 5) os três modelos (landing, cardápio, catálogo). Recorta34 e demais projetos do portfolio entram depois, se o dono quiser.
- Card: print em moldura de navegador/celular, selo de status ("No ar", "Em desenvolvimento", "Modelo de exemplo"), nome, segmento, 1 linha do que resolve, link "Ver ao vivo" (abre em nova aba, `rel="noopener noreferrer"`).
- Textos curtos (dados do portfolio, sem inventar métricas):
  - **InHouseBank** · Finanças pessoais · "Salário dividido em caixinhas, com empréstimos entre elas." · https://inhousebank.codenes.com.br · No ar.
  - **InseminaAI** · Agro · "Registro e controle de inseminações bovinas para inseminadores autônomos." · https://inseminaai.codenes.com.br · Em desenvolvimento.
- Honestidade: são projetos próprios da Codenes. Usar o título "Clientes e projetos" só se o dono confirmar que são trabalhos feitos para terceiros; caso contrário, "Projetos no ar". Sem logos nem nomes de cliente que não forem dele.
- Prints: capturar do site ao vivo, 1600×1000, WebP ≤ 120 KB, `alt` em português. Se o site estiver fora do ar na captura, usar o mockup do modelo.

**Modelos de demonstração (mockados)**
Rotas públicas `/modelos/landing`, `/modelos/cardapio`, `/modelos/catalogo`, páginas estáticas com dados fictícios, no mesmo código do site (sem banco).
- Faixa fixa no topo de cada modelo: "Modelo de exemplo, dados fictícios" + botão "Quero um assim" (WhatsApp com o modelo na mensagem) + link "Voltar ao site". `noindex`.
- **Landing (negócio local fictício, ex.: "Studio Aurora")**: hero, 3 benefícios, 3 depoimentos marcados como exemplo, CTA de WhatsApp, rodapé.
- **Cardápio ("Sabor da Casa")**: categorias em abas (Pratos, Bebidas, Sobremesas), cards com foto, nome, descrição curta, preço fictício, botão "Adicionar"; carrinho flutuante com total e botão "Enviar pedido no WhatsApp" que monta a mensagem. Sem pagamento.
- **Catálogo ("Casa & Cor")**: grade de produtos com filtro por categoria, página/modal de produto, botão "Pedir no WhatsApp" com o produto. Sem carrinho de pagamento.
- Fotos: reaproveitar `hero-*.jpg` e as fotos de serviço; produtos/pratos por foto genérica gerada (sem marca). Paleta laranja/creme do site. Estados: carregando (skeleton), vazio por filtro ("Nada nesta categoria"), carrinho vazio.
- Acessibilidade: abas com `role="tablist"`, botões ≥ 44px, foco visível, `alt` em todas as fotos, preços com `aria-label`.
- Os modelos alimentam os cards da seção Clientes e projetos (com selo "Modelo de exemplo") e o `og:image` das próprias rotas.

**Zeca (v3.2)**
1. `pt.ts`: `proof.published = true` e 5 itens (`ProofItem`: nome, segmento, resultado, url, image + `status`).
2. Ajustar `proof.tsx` (título, selo de status, links externos seguros).
3. Criar as rotas `/modelos/landing|cardapio|catalogo` com dados fixos em `src/content/modelos.ts`, faixa "Modelo de exemplo", `noindex` e fora do sitemap.
4. Capturar os prints de InHouseBank e InseminaAI (ou pedir ao dono) e gerar fotos de pratos/produtos.
5. Mensagem de WhatsApp pré-preenchida por modelo/pedido; testes de componente para carrinho e filtro.

## Lista curta para o Zeca (v3, vale sobre as linhas antigas de preço)
1. Remover valores dos cards de serviço (e `priceFrom` do componente do card); deixar só nome, tagline, 3 bullets e botão "Pedir orçamento".
2. FAQ "Quanto custa?": resposta sem número, com link para `#precos`. Tirar valores do hero, meta description e JSON-LD.
3. Seção `precos`: único lugar com "a partir de R$"; 1 linha por serviço; plano mensal em 1 frase só.
4. Sobre: manter `foto_nunes.jpg` (recorte 4:5, WebP ≤ 120 KB, `alt` com nome), legenda com nome, função e cidade, fundo `ink`.
5. Hero/eyebrow: citar Limoeiro do Norte e o Ceará; frase de dor curta na 1ª dobra.
6. Conferir com `grep -rn "R\$" src` que o valor só aparece em `pt.ts` e é renderizado apenas na seção `precos`.

## Lista anterior (v2)
1. `pt.ts` + tipos: 5 serviços finais (`sites-institucionais` novo, `catalogo-produtos` renomeado, `barbearia` removida), campos `priceFrom`, `priceNote`, `monthlyPlan`, e `proof.items` com modelos clicáveis.
2. Substituir `index.tsx` pela landing única com as 8 seções acima; mover o conteúdo útil de `servicos.*`, `sobre`, `faq` e `contato` para componentes de seção; remover as rotas antigas e criar os redirects 301.
3. Hero em 2 colunas, sem wordmark gigante, com linha de confiança e CTA visível no mobile.
4. Grid de serviços sem carrossel (remover `services-carousel.tsx`), cards com foto, preço "a partir de" e botão com mensagem de WhatsApp por serviço; card da oficina em linha própria.
5. Header com âncoras e link ativo; botão flutuante de WhatsApp no mobile; CTA ao fim de cada seção.
6. Seções Provas (escondida se vazia) e Preços (com plano mensal opcional).
7. Formulário curto com LGPD; manter o envio ao Neon.
8. Imagens: aplicar a tabela acima (regerar `landing-pages`, `oficina`; gerar `sites-institucionais` e `hero`; apagar `barbearia`; renomear `catalogo-digital`).
9. Analytics de cliques no WhatsApp, `og:image`, sitemap e JSON-LD.
10. Conferir contraste e navegação por teclado antes de entregar ao Tuco.

## Fora de escopo
Logo, paleta e fontes (já aprovadas). Valores de preço (Nico).
