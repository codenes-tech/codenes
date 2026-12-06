import type { LeadsDb } from "./leads.server";

/** Neon usa HTTP (Cloudflare Workers); qualquer outro host (Postgres local do Dev Container) usa TCP via `pg`. */
export function isNeonUrl(url: string): boolean {
  try {
    return new URL(url).hostname.endsWith(".neon.tech");
  } catch {
    return false;
  }
}

export async function getDb(): Promise<LeadsDb> {
  const url = process.env["DATABASE_URL"];
  if (!url) throw new Error("DATABASE_URL não configurada");
  if (isNeonUrl(url)) {
    const [{ neon }, { drizzle }] = await Promise.all([
      import("@neondatabase/serverless"),
      import("drizzle-orm/neon-http"),
    ]);
    return drizzle(neon(url));
  }
  const [{ Pool }, { drizzle }] = await Promise.all([
    import("pg"),
    import("drizzle-orm/node-postgres"),
  ]);
  return drizzle(new Pool({ connectionString: url, max: 3 }));
}
