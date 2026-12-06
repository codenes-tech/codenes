import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { assistente } from "@/content/assistente";
import { buildAssistantUrl, cleanAssistantText, isValidAssistantName } from "@/domain/whatsapp";

const text = (url: string) => new URL(url).searchParams.get("text") ?? "";

describe("roteiro do assistente", () => {
  it("tem os 6 serviços e Outro assunto, com textos fixos", () => {
    expect(assistente.services.map((s) => s.label)).toEqual([
      "Landing page",
      "Site institucional",
      "Cardápio digital",
      "Catálogo de produtos",
      "Oficina",
      "Barbearia",
      "Outro assunto",
    ]);
    expect(assistente.greeting).toBe("Oi! Em que posso ajudar?");
    expect(assistente.finalButton).toBe("Continuar no WhatsApp");
    expect(assistente.done("Ana")).toContain("Ana");
  });

  it("não usa verde nem promete preço ou prazo", () => {
    const all = JSON.stringify(assistente);
    expect(all).not.toMatch(/R\$|dias|verde/i);
  });
});

describe("mensagem gerada", () => {
  it("com negócio", () => {
    const url = buildAssistantUrl({
      name: "Ana",
      business: "uma oficina",
      service: "um cardápio digital",
    });
    expect(url).toMatch(/^https:\/\/wa\.me\/\d+\?text=/);
    expect(text(url)).toBe("Oi, sou Ana, tenho uma oficina e quero um cardápio digital.");
  });

  it("sem negócio", () => {
    expect(text(buildAssistantUrl({ name: "Ana", service: "uma landing page" }))).toBe(
      "Oi, sou Ana e quero uma landing page.",
    );
  });

  it("outro assunto", () => {
    expect(text(buildAssistantUrl({ name: "Ana", service: "" }))).toBe(
      "Oi, sou Ana. Quero conversar sobre um projeto.",
    );
  });

  it("acentos e caracteres especiais ficam codificados", () => {
    const url = buildAssistantUrl({
      name: "João & Cia",
      business: "padaria 50% off",
      service: "um cardápio digital",
    });
    expect(url).not.toMatch(/[ &]\w+ Cia/);
    expect(url.split("?text=")[1]).toContain("Jo%C3%A3o%20%26%20Cia");
    expect(text(url)).toContain("João & Cia");
  });

  it("limpa HTML, controles e limita tamanho", () => {
    expect(cleanAssistantText("<b>Ana</b>\n\n  Silva", 60)).toBe("b Ana /b Silva");
    expect(cleanAssistantText("x".repeat(200), 80)).toHaveLength(80);
    expect(text(buildAssistantUrl({ name: "A".repeat(200), service: "" }))).not.toContain(
      "A".repeat(61),
    );
  });

  it("nome precisa de 2 letras", () => {
    expect(isValidAssistantName("A")).toBe(false);
    expect(isValidAssistantName("  ")).toBe(false);
    expect(isValidAssistantName("Ana")).toBe(true);
  });
});

describe("avatar do assistente", () => {
  it("usa o avatar de bot e não a foto do dono", () => {
    const src = readFileSync("src/components/site/assistant.tsx", "utf8");
    expect(src).toContain("assistente-bot.png");
    expect(src).not.toContain("foto_nunes");
    expect(src).toContain('alt="Assistente virtual da Codenes"');
  });
});
