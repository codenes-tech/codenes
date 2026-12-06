export interface Service {
  id: string;
  name: string;
  tagline: string;
  forWho: string;
  includes: string[];
  /** Destaque: "main" vira card no grid; "secondary" ganha linha própria com selo. */
  tier: "main" | "secondary";
  /** URL de um modelo externo ao vivo. Sem URL, o link "Ver modelo" não aparece. */
  modelUrl?: string;
  /** Preço em reais. Sem valor, o site mostra "Consulte". */
  priceFrom?: number;
  /** Rótulo acima do valor. Padrão: "a partir de". */
  priceLabel?: string;
  /** Observação curta ao lado do preço, ex.: "pagamento único". */
  priceNote?: string;
  /** Plano mensal opcional (hospedagem, ajustes, suporte), em reais. */
  monthly?: number;
  /** true quando a mensalidade faz parte do serviço (ex.: cardápio); senão é plano opcional. */
  monthlyRequired?: boolean;
}

export interface ProofItem {
  name: string;
  segment: string;
  result: string;
  /** Selo de status, ex.: "No ar". */
  status: string;
  /** Logo do projeto (importada), exibida em 48 px. */
  logo?: string;
  /** Link ao vivo, só se o projeto estiver no ar. */
  url?: string;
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
  about: { title: string; paragraphs: string[] };
  faq: { q: string; a: string; href?: string; hrefLabel?: string }[];
  /** Modelos ou cases reais. Sem itens publicados, a seção e o link do menu somem. */
  proof: { published: boolean; title: string; menu: string; items: ProofItem[] };
  finalCta: { title: string; text: string };
}
