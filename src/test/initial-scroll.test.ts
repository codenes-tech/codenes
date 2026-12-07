import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { INITIAL_SCROLL_SCRIPT, SCROLL_STORAGE_KEY } from "@/lib/initial-scroll";

function run(opts: { navType: string; hash?: string; key?: string }) {
  const nav = vi
    .spyOn(performance, "getEntriesByType")
    .mockReturnValue([{ type: opts.navType }] as unknown as PerformanceEntryList);
  history.replaceState({ __TSR_key: opts.key ?? "k1" }, "", `/${opts.hash ?? ""}`);
  history.scrollRestoration = "auto";
  const scrollTo = vi.fn();
  vi.stubGlobal("scrollTo", scrollTo);
  new Function(INITIAL_SCROLL_SCRIPT)();
  nav.mockRestore();
  return scrollTo;
}

const saved = () => JSON.parse(sessionStorage.getItem(SCROLL_STORAGE_KEY) ?? "{}");

describe("scroll inicial", () => {
  beforeEach(() => {
    sessionStorage.setItem(
      SCROLL_STORAGE_KEY,
      JSON.stringify({ k1: { window: { scrollY: 4473 } }, k0: { window: { scrollY: 100 } } }),
    );
  });
  afterEach(() => {
    vi.unstubAllGlobals();
    sessionStorage.clear();
  });

  it("abrir ou recarregar sem hash: vai ao topo e apaga só o scroll salvo desta entrada", () => {
    for (const navType of ["navigate", "reload"]) {
      sessionStorage.setItem(
        SCROLL_STORAGE_KEY,
        JSON.stringify({ k1: { window: { scrollY: 4473 } }, k0: { window: { scrollY: 100 } } }),
      );
      const scrollTo = run({ navType });
      expect(scrollTo).toHaveBeenCalledWith(0, 0);
      expect(history.scrollRestoration).toBe("manual");
      expect(saved().k1).toBeUndefined();
      expect(saved().k0).toBeDefined();
    }
  });

  it("voltar/avançar do navegador: não mexe, o router restaura a posição", () => {
    const scrollTo = run({ navType: "back_forward" });
    expect(history.scrollRestoration).toBe("auto");
    expect(scrollTo).not.toHaveBeenCalled();
    expect(saved().k1).toBeDefined();
  });

  it("com hash (#precos): não mexe, o link leva à seção", () => {
    const scrollTo = run({ navType: "navigate", hash: "#precos" });
    expect(scrollTo).not.toHaveBeenCalled();
    expect(saved().k1).toBeDefined();
  });

  it("sessionStorage inválido não quebra a página", () => {
    sessionStorage.setItem(SCROLL_STORAGE_KEY, "{lixo");
    expect(() => run({ navType: "navigate" })).not.toThrow();
  });
});
