declare module "cloudflare:workers" {
  export const env: Record<string, unknown>;
}

declare module "virtual:grok-og-identity" {
  export const grokOgIdentity: {
    site: Record<string, unknown>;
  };
}
