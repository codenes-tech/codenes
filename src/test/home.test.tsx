import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { HOME_FAQ } from "@/components/home/faq-data";
import { Home } from "@/components/home/home";

describe("Página inicial", () => {
  const html = renderToStaticMarkup(<Home />);

  it("traz o título novo dos projetos e não o antigo", () => {
    expect(html).toContain("Nosso trabalho");
    expect(html).not.toContain("Soluções no ar");
  });

  it("mostra as telas do protótipo aprovado", () => {
    for (const id of [
      "inicio",
      "landing",
      "catalogo",
      "vitrine",
      "agendamento",
      "cardapio",
      "como",
      "projetos",
      "orcamento",
    ])
      expect(html).toContain(`id="${id}"`);
  });

  it("mantém o formulário com aceite LGPD, opt-in separado e honeypot", () => {
    expect(html).toContain('href="/privacidade"');
    expect(html).toContain('name="consent"');
    expect(html).toContain('name="marketing"');
    expect(html).toContain('name="website"');
  });

  it("FAQ visível e estruturado usam a mesma lista", () => {
    for (const f of HOME_FAQ) expect(html).toContain(f.q);
  });
});
