/** Dados fictícios dos modelos de demonstração (/modelos/$id). Nada aqui é preço ou cliente real da Codenes. */
export const CARDAPIO = {
  name: "Sabor da Casa (exemplo)",
  tagline: "Comida caseira, entrega no bairro.",
  categories: [
    {
      title: "Pratos do dia",
      items: [
        { name: "Feijoada completa", desc: "Arroz, couve, farofa e laranja.", price: "R$ 28,00" },
        { name: "Frango assado", desc: "Com baião de dois e vinagrete.", price: "R$ 24,00" },
      ],
    },
    {
      title: "Lanches",
      items: [
        { name: "X-Burguer da casa", desc: "Pão, carne, queijo e salada.", price: "R$ 18,00" },
        { name: "Tapioca recheada", desc: "Queijo coalho e carne de sol.", price: "R$ 14,00" },
      ],
    },
    {
      title: "Bebidas",
      items: [
        { name: "Suco natural", desc: "Caju, acerola ou maracujá.", price: "R$ 7,00" },
        { name: "Refrigerante lata", desc: "350 ml.", price: "R$ 6,00" },
      ],
    },
  ],
};

export const CATALOGO = {
  name: "Loja Modelo (exemplo)",
  tagline: "Roupas e acessórios com pedido pelo WhatsApp.",
  products: [
    { name: "Camiseta básica", price: "R$ 49,90" },
    { name: "Bolsa de couro", price: "R$ 119,00" },
    { name: "Boné ajustável", price: "R$ 39,90" },
    { name: "Sandália casual", price: "R$ 89,90" },
    { name: "Cinto social", price: "R$ 59,90" },
    { name: "Carteira slim", price: "R$ 69,90" },
  ],
};

export const LANDING = {
  name: "Studio Modelo (exemplo)",
  hook: "Seu cliente a um toque do WhatsApp.",
  text: "Uma página direta, rápida no celular e feita para uma ação: pedir orçamento.",
  benefits: [
    { title: "Rápida", text: "Abre em segundos, mesmo no 4G." },
    { title: "Direta", text: "Um objetivo e um botão em destaque." },
    { title: "Fácil de achar", text: "Pronta para aparecer no Google." },
  ],
};

export const INSTITUCIONAL = {
  name: "Almeida & Costa Contabilidade (exemplo)",
  tagline: "Contabilidade para pequenos negócios, sem complicação.",
  pages: ["Início", "Serviços", "Sobre", "Equipe", "Contato"],
  services: [
    { title: "Abertura de empresa", text: "CNPJ e MEI do começo ao fim." },
    { title: "Contabilidade mensal", text: "Impostos e notas em dia." },
    { title: "Consultoria", text: "Orientação para crescer com segurança." },
  ],
  team: ["Ana Almeida, contadora", "Paulo Costa, consultor"],
  address: "Rua Exemplo, 123 · Centro · Cidade Fictícia",
};

export const OFICINA = {
  name: "Auto Center Modelo (exemplo)",
  tagline: "Mecânica de confiança, orçamento sem compromisso.",
  services: [
    "Revisão completa",
    "Troca de óleo e filtros",
    "Freios e suspensão",
    "Alinhamento e balanceamento",
    "Diagnóstico eletrônico",
    "Ar-condicionado",
  ],
  hours: ["Segunda a sexta: 8h às 18h", "Sábado: 8h às 12h"],
  address: "Av. Exemplo, 456 · Bairro Fictício",
};
