import { describe, expect, it } from "vitest";
import { assertPublicBrand } from "@/domain/brand";
import { buildWhatsappUrl, leadSchema } from "@/domain/whatsapp";

const valid = {
  name: "Ana",
  phone: "(88) 99999-0000",
  segment: "Site para oficina",
  consent: true,
  message: "",
} as const;

describe("brand", () => {
  it("rejects Codeness", () => {
    expect(() => assertPublicBrand("Codeness site")).toThrow();
    expect(assertPublicBrand("Codenes site")).toBe("Codenes site");
  });
});

describe("whatsapp lead", () => {
  it("targets Wesley's number with only the allowed fields", () => {
    const lead = leadSchema.parse({ ...valid, extra: "secret" });
    const url = buildWhatsappUrl(lead);
    expect(url.startsWith("https://wa.me/5588999375708?text=")).toBe(true);
    const text = decodeURIComponent(url.split("text=")[1] ?? "");
    expect(text).toContain("Ana");
    expect(text).toContain("Site para oficina");
    expect(text).not.toContain("secret");
  });

  it("includes the objective only when filled", () => {
    const empty = decodeURIComponent(
      buildWhatsappUrl(leadSchema.parse(valid)).split("text=")[1] ?? "",
    );
    expect(empty).not.toContain("Objetivo");
    const filled = decodeURIComponent(
      buildWhatsappUrl(leadSchema.parse({ ...valid, message: "Quero um catálogo" })).split(
        "text=",
      )[1] ?? "",
    );
    expect(filled).toContain("Quero um catálogo");
  });

  it("requires name, phone and segment; message is optional", () => {
    expect(leadSchema.safeParse({ ...valid, name: "" }).success).toBe(false);
    expect(leadSchema.safeParse({ ...valid, phone: "123" }).success).toBe(false);
    expect(leadSchema.safeParse({ ...valid, segment: "x" }).success).toBe(false);
    expect(leadSchema.safeParse({ ...valid, message: undefined }).success).toBe(true);
  });
});
