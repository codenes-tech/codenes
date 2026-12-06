import { leads } from "../../drizzle/schema";
import { CONSENT_VERSION, MARKETING_CONSENT_VERSION, type Lead } from "@/domain/whatsapp";

/** Subconjunto do cliente Drizzle usado aqui; permite testar sem banco. */
export type LeadsDb = {
  insert: (table: typeof leads) => {
    values: (row: typeof leads.$inferInsert) => PromiseLike<unknown>;
  };
};

/** Grava um lead já validado, com data e versão do aceite. Mensagem vazia vira NULL. */
export async function insertLead(db: LeadsDb, lead: Lead, now: Date = new Date()): Promise<void> {
  await db.insert(leads).values({
    name: lead.name,
    phone: lead.phone,
    segment: lead.segment,
    message: lead.message || null,
    consentAt: now,
    consentVersion: CONSENT_VERSION,
    marketingConsent: lead.marketing,
    marketingConsentAt: lead.marketing ? now : null,
    marketingConsentVersion: lead.marketing ? MARKETING_CONSENT_VERSION : null,
  });
}
