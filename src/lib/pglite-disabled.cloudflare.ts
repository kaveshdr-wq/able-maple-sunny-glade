/**
 * Cloudflare build guard: production data must use Hyperdrive/PostgreSQL.
 * This replaces the large PGlite package in the Worker bundle; the database URL
 * resolver throws before this module can be constructed if Hyperdrive is absent.
 */
export class PGlite {
  constructor() {
    throw new Error(
      "PGlite is disabled in the Cloudflare Worker. Configure HYPERDRIVE and use PostgreSQL.",
    );
  }
}
