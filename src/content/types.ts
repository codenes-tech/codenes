export interface Service {
  id: string;
  name: string;
  tagline: string;
  forWho: string;
  includes: string[];
  /** Destaque: "main" vira card no grid; "secondary" ganha linha própria com selo. */
  tier: "main" | "secondary";
  /** Id do modelo de demonstração em /modelos/$id. */
  model?: string;
  /** Preço em reais. Sem valor, o site mostra "Consulte". */
  priceFrom?: number;
  /** Rótulo acima do valor. Padrão: "a partir de". */
  priceLabel?: string;
  /** Observação curta ao lado do preço, ex.: "pagamento único". */
  priceNote?: string;
  /** Plano mensal opcional (hospedagem, ajustes, suporte), em reais. */
  monthly?: number;
}

export interface ProofItem {
  name: string;
  segment: string;
  result: string;
  /** "projeto" = trabalho real; "modelo" = demonstração fictícia em /modelos/$id. */
  kind: "projeto" | "modelo";
  /** Link externo (só se o projeto estiver no ar) ou rota interna do modelo. */
  url?: string;
  /** Print 16:10. */
  image?: string;
}

export interface SiteContent {
  hero: {
    eyebrow: string;
    hook: string;
    value: string;
    ctaPrimary: string;
    ctaSecondary: string;
    /** Frase de dor, logo abaixo do título. */
    pain: string;
    trust: string[];
  };
  steps: { title: string; text: string }[];
  services: Service[];
  pricing: { title: string; note: string; fidelity: string; monthlyText: string };
  about: { title: string; city: string; paragraphs: string[] };
  faq: { q: string; a: string; href?: string; hrefLabel?: string }[];
  /** Modelos ou cases reais. Sem itens publicados, a seção e o link do menu somem. */
  proof: { published: boolean; items: ProofItem[] };
  finalCta: { title: string; text: string };
}
