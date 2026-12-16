/**
 * Cloudflare-specific database URL resolver.
 *
 * Hyperdrive owns the database connection pool; its connection string is
 * exposed through the HYPERDRIVE binding. This module is selected only by the
 * Cloudflare Vite config, keeping cloudflare:workers out of Netlify bundles.
 * Unlike local preview, a Cloudflare deployment must never silently fall back
 * to ephemeral PGlite storage.
 */
import { env } from "cloudflare:workers";

type HyperdriveBinding = { connectionString?: string };

export function getDatabaseUrl(): string {
  const hyperdrive = (env as unknown as { HYPERDRIVE?: HyperdriveBinding }).HYPERDRIVE;
  const hyperdriveUrl = hyperdrive?.connectionString?.trim();
  if (hyperdriveUrl) return hyperdriveUrl;

  const fallback =
    typeof process !== "undefined" ? process.env.DATABASE_URL : undefined;
  if (fallback?.trim()) return fallback;

  throw new Error(
    "[cloudflare] No PostgreSQL connection is configured. Add the HYPERDRIVE binding " +
      "or set DATABASE_URL for a local non-production test database.",
  );
}
