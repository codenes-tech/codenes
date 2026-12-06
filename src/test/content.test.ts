import { describe, expect, it } from "vitest";
import { pt } from "@/content/pt";
import { buildServiceUrl, formatBRL } from "@/domain/whatsapp";

describe("conteúdo da landing", () => {
  it("tem os 6 serviços e dois secundários (oficina e barbearia)", () => {
    expect(pt.services.map((s) => s.id)).toEqual([
      "landing-pages",
      "sites-institucionais",
      "cardapio-digital",
      "catalogo-produtos",
      "oficina",
      "barbearia",
    ]);
    expect(pt.services.filter((s) => s.tier === "secondary").map((s) => s.id)).toEqual([
      "oficina",
      "barbearia",
    ]);
  });

  it("traz a frase de fidelidade autorizada pelo dono", () => {
    expect(pt.pricing.fidelity).toBe(
      "Sites sem fidelidade; contratos específicos podem ter condições próprias.",
    );
  });

  it("serviço com preço tem plano mensal; só a barbearia está sem preço", () => {
    for (const s of pt.services.filter((x) => x.id !== "barbearia")) {
      expect(s.priceFrom).toBeGreaterThan(0);
      expect(s.monthly).toBeGreaterThan(0);
    }
  });
});

describe("helpers de preço e WhatsApp", () => {
  it("formata em reais sem centavos", () => {
    expect(formatBRL(1200).replace(/\s/g, " ")).toBe("R$ 1.200");
  });

  it("inclui o serviço na mensagem do WhatsApp", () => {
    const text = decodeURIComponent(buildServiceUrl("Landing pages").split("text=")[1] ?? "");
    expect(text).toContain("orçamento de Landing pages");
  });
});

describe("preço só na seção Preços", () => {
  it("FAQ, hero e finalCta não trazem valores em reais", () => {
    const text = JSON.stringify({ faq: pt.faq, hero: pt.hero, finalCta: pt.finalCta });
    expect(text).not.toMatch(/R\$/);
  });
});
