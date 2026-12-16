/**
 * Cloudflare-specific database URL resolver.
 *
 * Hyperdrive owns the database connection pool; its connection string is
 * exposed through the HYPERDRIVE binding. This module is selected only by the
 * Cloudflare Vite config, keeping cloudflare:workers out of Netlify bundles.
 */
import { env } from "cloudflare:workers";

type HyperdriveBinding = { connectionString?: string };

export function getDatabaseUrl(): string | undefined {
  const hyperdrive = (env as unknown as { HYPERDRIVE?: HyperdriveBinding }).HYPERDRIVE;
  const hyperdriveUrl = hyperdrive?.connectionString?.trim();
  if (hyperdriveUrl) return hyperdriveUrl;

  const fallback =
    typeof process !== "undefined" ? process.env.DATABASE_URL : undefined;
  return fallback?.trim() || undefined;
}
