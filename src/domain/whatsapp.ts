import { z } from "zod";
import { WHATSAPP_NUMBER } from "./brand";
import { isValidPhone } from "./phone";

/** Versão do texto do aceite LGPD gravada junto do lead. Mude ao alterar o texto ou a política. */
export const CONSENT_VERSION = "2026-12-06-rascunho";

/** Versão do texto da caixa opcional de novidades e ofertas (consentimento separado, desmarcado). */
export const MARKETING_CONSENT_VERSION = "2026-12-06-ofertas-rascunho";

export const SEGMENTS = [
  "Landing page",
  "Site institucional",
  "Cardápio digital",
  "Catálogo de produtos",
  "Site para oficina",
  "Site para barbearia",
  "Ainda não sei",
] as const;

export const leadSchema = z.object({
  name: z.string().trim().min(2, "Informe seu nome").max(80, "Use no máximo 80 caracteres"),
  phone: z
    .string()
    .trim()
    .refine((v) => isValidPhone(v), "Informe um número com DDD, ex.: (88) 99999-0000"),
  segment: z.enum(SEGMENTS, { error: "Escolha o serviço" }),
  message: z.string().trim().max(500, "Use no máximo 500 caracteres").optional().default(""),
  consent: z.literal(true, { error: "Aceite para enviarmos o orçamento" }),
  /** Opt-in opcional de novidades e ofertas. Sem marcação, vale false. */
  marketing: z.boolean().optional().default(false),
  /** Honeypot: campo oculto no formulário; humanos deixam vazio. */
  website: z.string().max(200).optional().default(""),
});

export type Lead = z.infer<typeof leadSchema>;

/** Builds the wa.me URL with only the allowed fields. */
export function buildWhatsappUrl(lead: Lead): string {
  const lines = [
    "Olá, Codenes! Quero um orçamento.",
    "",
    `*Nome:* ${lead.name}`,
    `*Telefone:* ${lead.phone}`,
    `*Segmento:* ${lead.segment}`,
  ];
  if (lead.message) lines.push(`*Objetivo:* ${lead.message}`);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
}

/** Link do WhatsApp com mensagem pronta; `subject` entra como "orçamento de ...". */
export function buildServiceUrl(subject?: string): string {
  const text = subject
    ? `Olá, Codenes! Quero um orçamento de ${subject}.`
    : "Olá, Codenes! Quero saber mais sobre os serviços.";
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export const WHATSAPP_QUICK_URL = buildServiceUrl();

/** "R$ 1.200" (sem centavos). */
export function formatBRL(value: number): string {
  return `R$ ${value.toLocaleString("pt-BR", { maximumFractionDigits: 0 })}`;
}

export const ASSISTANT_NAME_MIN = 2;
export const ASSISTANT_NAME_MAX = 60;
export const ASSISTANT_BUSINESS_MAX = 80;

/** Texto puro: tira caracteres de controle, junta espaços e corta no limite. */
export function cleanAssistantText(value: string, max: number): string {
  const plain = Array.from(value, (ch) => {
    const code = ch.charCodeAt(0);
    return code < 32 || code === 127 || ch === "<" || ch === ">" ? " " : ch;
  }).join("");
  return plain.replace(/\s+/g, " ").trim().slice(0, max);
}

export function isValidAssistantName(value: string): boolean {
  return cleanAssistantText(value, ASSISTANT_NAME_MAX).length >= ASSISTANT_NAME_MIN;
}

/** Link do WhatsApp do assistente. Monta tudo no navegador: nada é enviado a servidor algum. */
export function buildAssistantUrl(input: {
  name: string;
  business?: string;
  /** Trecho depois de "quero", ex.: "um cardápio digital". Vazio = outro assunto. */
  service: string;
}): string {
  const name = cleanAssistantText(input.name, ASSISTANT_NAME_MAX);
  const business = cleanAssistantText(input.business ?? "", ASSISTANT_BUSINESS_MAX);
  const service = cleanAssistantText(input.service, 60);
  let text: string;
  if (!service) text = `Oi, sou ${name}. Quero conversar sobre um projeto.`;
  else if (business) text = `Oi, sou ${name}, tenho ${business} e quero ${service}.`;
  else text = `Oi, sou ${name} e quero ${service}.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}
