import { describe, expect, it, vi } from "vitest";
import { insertLead, type LeadsDb } from "@/lib/leads.server";
import { CONSENT_VERSION, MARKETING_CONSENT_VERSION, leadSchema } from "@/domain/whatsapp";
import { createRateLimiter } from "@/lib/rate-limit";

function fakeDb() {
  const values = vi.fn().mockResolvedValue(undefined);
  const insert = vi.fn().mockReturnValue({ values });
  return { db: { insert } as unknown as LeadsDb, insert, values };
}

const base = {
  name: "Ana Souza",
  phone: "(88) 99999-0000",
  segment: "Site para oficina",
  consent: true,
};

describe("insertLead", () => {
  it("grava os campos informados com data e versão do aceite", async () => {
    const { db, values } = fakeDb();
    const now = new Date("2026-12-06T12:00:00Z");
    await insertLead(db, leadSchema.parse({ ...base, message: "Quero um cardápio" }), now);
    expect(values).toHaveBeenCalledWith({
      name: "Ana Souza",
      phone: "(88) 99999-0000",
      segment: "Site para oficina",
      message: "Quero um cardápio",
      consentAt: now,
      consentVersion: CONSENT_VERSION,
      marketingConsent: false,
      marketingConsentAt: null,
      marketingConsentVersion: null,
    });
  });

  it("grava NULL na mensagem vazia", async () => {
    const { db, values } = fakeDb();
    await insertLead(db, leadSchema.parse(base));
    expect(values).toHaveBeenCalledWith(expect.objectContaining({ message: null }));
  });

  it("propaga erro do banco", async () => {
    const { db, values } = fakeDb();
    values.mockRejectedValue(new Error("falhou"));
    await expect(insertLead(db, leadSchema.parse(base))).rejects.toThrow("falhou");
  });
});

describe("consentimento no servidor", () => {
  it("rejeita lead sem aceite ou com aceite falso", () => {
    const { consent: _omit, ...semAceite } = base;
    expect(leadSchema.safeParse(semAceite).success).toBe(false);
    expect(leadSchema.safeParse({ ...base, consent: false }).success).toBe(false);
    expect(leadSchema.safeParse({ ...base, consent: "on" }).success).toBe(false);
    expect(leadSchema.safeParse(base).success).toBe(true);
  });
});

describe("rate limit", () => {
  it("bloqueia depois do limite e libera depois da janela", () => {
    const rl = createRateLimiter(2, 1000);
    expect(rl.allow("ip", 0)).toBe(true);
    expect(rl.allow("ip", 10)).toBe(true);
    expect(rl.allow("ip", 20)).toBe(false);
    expect(rl.allow("outro", 20)).toBe(true);
    expect(rl.allow("ip", 1500)).toBe(true);
  });
});

describe("opt-in de novidades e ofertas", () => {
  it("é opcional e vale false quando não vem no envio", () => {
    expect(leadSchema.parse(base).marketing).toBe(false);
    expect(leadSchema.safeParse({ ...base, marketing: "on" }).success).toBe(false);
  });

  it("marcado: grava booleano, data e versão do texto", async () => {
    const { db, values } = fakeDb();
    const now = new Date("2026-12-06T12:00:00Z");
    await insertLead(db, leadSchema.parse({ ...base, marketing: true }), now);
    expect(values).toHaveBeenCalledWith(
      expect.objectContaining({
        marketingConsent: true,
        marketingConsentAt: now,
        marketingConsentVersion: MARKETING_CONSENT_VERSION,
      }),
    );
  });

  it("desmarcado: não grava data nem versão", async () => {
    const { db, values } = fakeDb();
    await insertLead(db, leadSchema.parse({ ...base, marketing: false }));
    expect(values).toHaveBeenCalledWith(
      expect.objectContaining({
        marketingConsent: false,
        marketingConsentAt: null,
        marketingConsentVersion: null,
      }),
    );
  });

  it("o aceite principal continua obrigatório mesmo com o opt-in marcado", () => {
    const { consent: _omit, ...semAceite } = base;
    expect(leadSchema.safeParse({ ...semAceite, marketing: true }).success).toBe(false);
  });
});
