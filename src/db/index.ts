import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

type DB = ReturnType<typeof drizzle<typeof schema>>;

// Reuse one connection pool across hot reloads in dev (and across invocations of a warm serverless instance).
const globalForDb = globalThis as unknown as { db?: DB };

/** Lazily connects so `next build` works without DATABASE_URL set. */
export function getDb(): DB {
  if (globalForDb.db) return globalForDb.db;

  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is not set. Copy .env.example to .env.local and fill it in.");

  const client = postgres(url, {
    max: process.env.NODE_ENV === "production" ? 5 : 1,
    // Transaction-mode poolers (Supabase :6543, PgBouncer) don't support prepared statements.
    prepare: process.env.DATABASE_PREPARE !== "false",
  });
  globalForDb.db = drizzle(client, { schema });
  return globalForDb.db;
}

export { schema };
