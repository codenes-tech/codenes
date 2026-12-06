import { z } from "zod";
import { WHATSAPP_NUMBER } from "./brand";
import { isValidPhone } from "./phone";

/** Versão do texto do aceite LGPD gravada junto do lead. Mude ao alterar o texto ou a política. */
export const CONSENT_VERSION = "2026-12-06-rascunho";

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
