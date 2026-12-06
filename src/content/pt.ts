import type { SiteContent } from "./types";

/**
 * Textos e preços do site. Para ajustar um valor, edite `priceFrom` e `monthly` do serviço.
 * Sem `priceFrom`, o site mostra "Consulte". Preços são propostas, o dono ainda revisa.
 */
export const pt: SiteContent = {
  hero: {
    eyebrow: "Sites para pequenos negócios · Limoeiro do Norte e todo o Ceará",
    hook: "Site bonito que não vende é só despesa.",
    value:
      "Landing pages, sites e cardápios digitais com pedido no WhatsApp. Pronto em até 7 dias.",
    ctaPrimary: "Pedir orçamento no WhatsApp",
    ctaSecondary: "Ver serviços",
    pain: "Seu cliente decide em segundos se confia em você. Seu site precisa ajudar, não atrapalhar.",
    trust: ["Pronto em até 7 dias", "Sem taxa por pedido", "Atendimento direto com quem faz"],
  },
  steps: [
    {
      title: "Conversa rápida",
      text: "Você conta como funciona o seu negócio e o que precisa vender.",
    },
    {
      title: "Criação",
      text: "Montamos textos, visual e SEO focados em gerar contato. Pronto em até 7 dias.",
    },
    { title: "No ar", text: "Seu site publicado, rápido no celular e com o WhatsApp a um toque." },
  ],
  services: [
    {
      id: "landing-pages",
      name: "Landing pages",
      tagline: "Uma página, um objetivo: fazer o cliente chamar você.",
      forWho: "Para quem quer divulgar um serviço, uma promoção ou anunciar no Google e Instagram.",
      includes: [
        "Texto persuasivo focado em conversão",
        "Botão de WhatsApp em destaque",
        "Carregamento rápido no celular",
        "SEO básico configurado",
      ],
      tier: "main",
      model: "landing",
      priceFrom: 1200,
      priceNote: "pagamento único",
      monthly: 59,
    },
    {
      id: "sites-institucionais",
      name: "Sites institucionais",
      tagline: "Seu negócio com cara de empresa séria, em várias páginas.",
      forWho: "Para quem precisa apresentar equipe, serviços e contato em um site completo.",
      includes: [
        "Até 5 páginas (início, serviços, sobre, contato...)",
        "Botão de WhatsApp em todas as páginas",
        "Pronto para aparecer no Google",
        "Domínio e hospedagem configurados",
      ],
      tier: "main",
      model: "institucional",
      priceFrom: 1800,
      priceNote: "pagamento único",
      monthly: 79,
    },
    {
      id: "cardapio-digital",
      name: "Cardápio digital",
      tagline: "Seu cliente escolhe, o pedido chega pronto no WhatsApp.",
      forWho: "Para restaurantes, lanchonetes e delivery que querem receber pedidos organizados.",
      includes: [
        "Cardápio com fotos que dão água na boca",
        "Pedido organizado direto no WhatsApp",
        "Sem taxa por pedido",
        "Fácil de atualizar pratos e preços",
      ],
      tier: "main",
      model: "cardapio",
      priceFrom: 300,
      priceLabel: "implantação",
      priceNote: "mais mensalidade",
      monthly: 49,
    },
    {
      id: "catalogo-produtos",
      name: "Catálogo de produtos",
      tagline: "Seus produtos com foto e preço, e o pedido chega pronto no WhatsApp.",
      forWho: "Para lojas e varejo que querem mostrar produtos e receber pedidos sem complicação.",
      includes: [
        "Cadastro de produtos com foto e preço",
        "Pedido organizado direto no WhatsApp",
        "Sem taxa por pedido",
        "Link fácil de compartilhar",
      ],
      tier: "main",
      model: "catalogo",
      priceFrom: 1500,
      priceNote: "até 30 produtos",
      monthly: 89,
    },
    {
      id: "oficina",
      name: "Sites para oficinas",
      tagline: "Modelo pronto para oficinas mecânicas, no ar em poucos dias.",
      forWho: "Para oficinas que querem passar confiança e receber pedidos de orçamento.",
      includes: [
        "Estrutura feita para o seu segmento",
        "Serviços, horários e localização",
        "Pedido de orçamento via WhatsApp",
        "Personalização com sua marca",
      ],
      tier: "secondary",
      model: "oficina",
      priceFrom: 1200,
      priceNote: "modelo pronto",
      monthly: 59,
    },
  ],
  pricing: {
    title: "Quanto custa",
    note: "Valor final depende do que o seu negócio precisa. O orçamento é grátis.",
    fidelity: "Sites sem fidelidade; contratos específicos podem ter condições próprias.",
    monthlyText: "Plano mensal opcional (hospedagem, ajustes e suporte)",
  },
  about: {
    title: "Resultado antes de enfeite.",
    city: "Limoeiro do Norte, CE",
    paragraphs: [
      "A Codenes é de Limoeiro do Norte, no Ceará. A ideia surgiu para inovar pequenos e médios negócios e ajudá-los a vender mais na internet. Muita gente fica travada no digital, sem saber por onde começar ou com medo de gastar à toa, e a ideia aqui é tirar esse peso das suas costas.",
      "Cada projeto junta tecnologia, copywriting e SEO: o visual chama atenção, o texto convence e a estrutura ajuda você a ser encontrado no Google.",
      "O atendimento é direto, sem intermediários e sem linguagem complicada. Você fala com quem faz.",
    ],
  },
  faq: [
    {
      q: "Em quanto tempo fica pronto?",
      a: "Em até 7 dias, dependendo do projeto. Landing pages costumam ser as mais rápidas.",
    },
    {
      q: "Quanto custa?",
      a: "Depende do serviço e do que o seu negócio precisa. Veja a seção Preços ou peça um orçamento grátis no WhatsApp.",
      href: "/#precos",
      hrefLabel: "Ver preços",
    },
    {
      q: "Preciso entender de domínio e hospedagem?",
      a: "Não. A parte técnica fica por nossa conta, e o site já sai pronto para usar.",
    },
    {
      q: "E se eu precisar de ajuda ou de alterações depois?",
      a: "Você sempre será atendido para tirar dúvidas. Quem não tem plano de acompanhamento conta com ajustes por até 7 dias após a entrega. Depois disso, alterações e suporte mais completo dependem do plano escolhido.",
    },
    {
      q: "Meu negócio vai aparecer no Google?",
      a: "O site já sai com SEO configurado. O resultado depende de tempo, mas você já sai na frente de quem não tem site.",
    },
    {
      q: "Como funciona o pedido pelo WhatsApp?",
      a: "O cliente escolhe no cardápio digital e o pedido chega organizado no seu WhatsApp. Não cobramos taxa por pedido.",
    },
  ],
  // Modelos clicáveis ou cases reais. Enquanto `published` for false ou a lista estiver vazia,
  // a seção "Provas" e o link do menu não aparecem.
  proof: {
    published: true,
    items: [
      {
        name: "In-House Bank",
        segment: "Sistema financeiro",
        result:
          "Carnê em PDF com QR Pix por parcela e acompanhamento de retorno, lucro e patrimônio.",
        kind: "projeto",
      },
      {
        name: "Insemina aí",
        segment: "Aplicativo para o campo",
        result: "Registro de inseminações bovinas, feito para o dia a dia do produtor.",
        kind: "projeto",
      },
      {
        name: "Landing page",
        segment: "Modelo de demonstração",
        result: "Uma página, um objetivo: levar o visitante ao WhatsApp.",
        kind: "modelo",
        url: "/modelos/landing",
      },
      {
        name: "Cardápio digital",
        segment: "Modelo de demonstração",
        result: "Categorias, pratos e pedido pelo WhatsApp.",
        kind: "modelo",
        url: "/modelos/cardapio",
      },
      {
        name: "Catálogo de produtos",
        segment: "Modelo de demonstração",
        result: "Produtos com foto e preço, pedido pelo WhatsApp.",
        kind: "modelo",
        url: "/modelos/catalogo",
      },
    ],
  },
  finalCta: {
    title: "Vamos colocar seu negócio para vender online?",
    text: "Conte o que você precisa em poucos campos e receba seu orçamento pelo WhatsApp.",
  },
};
