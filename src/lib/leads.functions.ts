import { createServerFn } from "@tanstack/react-start";
import { leadSchema } from "@/domain/whatsapp";
import { createRateLimiter } from "./rate-limit";

const MAX_BODY_CHARS = 4096;
const limiter = createRateLimiter(5, 10 * 60 * 1000);

function logError(event: string, error: unknown): void {
  // Sem dados do lead no log (nome, telefone, mensagem).
  console.error(
    JSON.stringify({
      level: "error",
      event,
      message: error instanceof Error ? error.message : String(error),
      at: new Date().toISOString(),
    }),
  );
}

/** Salva um lead do formulário de contato. Endpoint público: valida a entrada e grava no Neon. */
export const submitLead = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => {
    if (JSON.stringify(input ?? null).length > MAX_BODY_CHARS) throw new Error("payload_too_large");
    const parsed = leadSchema.safeParse(input);
    if (!parsed.success) throw new Error("invalid_input");
    return parsed.data;
  })
  .handler(async ({ data }) => {
    // Honeypot preenchido: provável robô. Responde ok sem gravar, para não dar pista.
    if (data.website) return { ok: true };

    const { getRequestHeader } = await import("@tanstack/react-start/server");
    const ip = getRequestHeader("cf-connecting-ip") ?? getRequestHeader("x-forwarded-for") ?? "?";
    if (!limiter.allow(ip)) {
      logError("lead_rate_limited", "too_many_requests");
      throw new Error("too_many_requests");
    }

    try {
      const [{ getDb }, { insertLead }] = await Promise.all([
        import("./db.server"),
        import("./leads.server"),
      ]);
      await insertLead(await getDb(), data);
    } catch (error) {
      logError("lead_insert_failed", error);
      throw new Error("lead_insert_failed");
    }
    return { ok: true };
  });
