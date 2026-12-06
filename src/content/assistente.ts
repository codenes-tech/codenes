/** Textos e opções do assistente de mensagem (roteiro fixo, sem IA). Edite aqui para trocar. */
export const OTHER_SUBJECT = "Outro assunto";

export const assistente = {
  title: "Conversa com a Codenes",
  headerName: "Codenes",
  headerStatus: "online",
  greeting: "Oi! Em que posso ajudar?",
  askService: "Qual serviço você procura?",
  askName: "Qual é o seu nome?",
  askBusiness: "E qual é o seu negócio? (opcional)",
  nameError: "Digite seu nome (mínimo 2 letras).",
  done: (name: string) => `Perfeito, ${name}! Toque abaixo e continue a conversa no WhatsApp.`,
  finalButton: "Continuar no WhatsApp",
  privacyNote:
    "Só abrimos o WhatsApp com a mensagem pronta. Não guardamos o que você digitou aqui.",
  send: "Enviar",
  skip: "Pular",
  restart: "Recomeçar",
  back: "Voltar",
  close: "Fechar conversa",
  open: "Abrir conversa",
  // label = botão; phrase = trecho da mensagem ("quero {phrase}"); vazio = outro assunto
  services: [
    { label: "Landing page", phrase: "uma landing page" },
    { label: "Site institucional", phrase: "um site institucional" },
    { label: "Cardápio digital", phrase: "um cardápio digital" },
    { label: "Catálogo de produtos", phrase: "um catálogo de produtos" },
    { label: "Oficina", phrase: "um site para oficina" },
    { label: "Barbearia", phrase: "um site para barbearia" },
    { label: OTHER_SUBJECT, phrase: "" },
  ],
} as const;

export type AssistantService = (typeof assistente.services)[number];
