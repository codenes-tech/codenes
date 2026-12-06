import { describe, expect, it } from "vitest";
import { isNeonUrl } from "@/lib/db.server";

describe("isNeonUrl", () => {
  it("reconhece o host do Neon", () => {
    expect(isNeonUrl("postgres://u:p@ep-x-pooler.sa-east-1.aws.neon.tech/db?sslmode=require")).toBe(
      true,
    );
  });
  it("trata o Postgres local como não-Neon", () => {
    expect(isNeonUrl("postgres://codenes:codenes@db:5432/codenes")).toBe(false);
  });
  it("não quebra com URL inválida", () => {
    expect(isNeonUrl("lixo")).toBe(false);
  });
});
