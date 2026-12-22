import { Pool } from "pg";

let pool: Pool | undefined;

/** One small pool per server instance, created on first use so builds need no database. */
export function db() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) throw new Error("DATABASE_URL is not set");
  if (!pool) {
    pool = new Pool({ connectionString, max: 3, connectionTimeoutMillis: 8000, idleTimeoutMillis: 10_000 });
    // An idle connection dropped by the database must not crash the server.
    pool.on("error", (err) => console.error("Database connection lost:", err.message));
  }
  return pool;
}
