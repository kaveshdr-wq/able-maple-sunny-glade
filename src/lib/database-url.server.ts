/**
 * Node/Netlify database URL resolver.
 *
 * Cloudflare builds alias this module to database-url.cloudflare.server.ts so
 * the existing Netlify runtime never imports Cloudflare's virtual modules.
 */
export function getDatabaseUrl(): string | undefined {
  const value = typeof process !== "undefined" ? process.env.DATABASE_URL : undefined;
  return value?.trim() || undefined;
}
