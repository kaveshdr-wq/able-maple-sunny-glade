# Cloudflare Workers migration with the existing Pages hostname

## Goal

Keep `https://jalurmd.pages.dev` as the public browser-facing hostname while moving the TanStack Start server runtime to Cloudflare Workers.

The existing Netlify deployment and the existing Cloudflare Pages project must remain untouched until a separately tested migration is approved.

## Architecture

```
Browser
  |
  | https://jalurmd.pages.dev
  v
Cloudflare Pages project: jalurmd
  |
  | Pages Function service binding: JALURMD_APP
  v
Cloudflare Worker: jalurmd-app-worker
  |
  +-- TanStack Start SSR and server functions
  +-- Better Auth
  +-- PostgreSQL through Cloudflare Hyperdrive
```

The Pages project remains the public hostname owner. Its `functions/_middleware.ts` forwards every request to the application Worker through a Service Binding. The application Worker does not need a public `workers.dev` hostname; its Wrangler configuration will set `workers_dev: false`.

Cloudflare documents Service Bindings for Pages Functions, including the `context.env.SERVICE.fetch(context.request)` pattern:
- https://developers.cloudflare.com/pages/functions/bindings/#service-bindings
- https://developers.cloudflare.com/pages/functions/wrangler-configuration/

## Why this bridge is needed

Cloudflare's current first-party TanStack Start deployment path uses the Cloudflare Vite plugin and deploys the application as a Worker with Static Assets. It is not a Pages build output:
- https://developers.cloudflare.com/workers/framework-guides/web-apps/tanstack-start/
- https://developers.cloudflare.com/workers/static-assets/migration-guides/vercel-to-workers/tanstack-start/

A Worker cannot directly claim the generated `*.pages.dev` project hostname. The Pages project can, however, keep that hostname and forward traffic to a Worker using a Service Binding.

## Current application findings

- The repository's existing Vite build uses Nitro's `netlify` preset.
- The existing Netlify build publishes `dist`; its deployment configuration must remain unchanged.
- The app uses TanStack Start and is on a sufficiently recent `@tanstack/react-start` version for the Cloudflare server entry.
- Server-only modules read several environment variables at module initialization, including database and Better Auth configuration. Cloudflare Workers inject runtime bindings differently; these reads must be adapted before the Worker is deployable.
- The PostgreSQL integration uses `pg`. Cloudflare supports node-postgres with Hyperdrive; the Worker needs a Hyperdrive binding and Node.js compatibility.
- The existing `server/middleware/grok-pwa.ts` is a Nitro/h3 middleware. Its response transformation and manifest/install handling need a Cloudflare/TanStack-compatible implementation.

## Implementation stages

1. **Preserve the public hostname**
   - Add the Pages Function proxy middleware (this branch).
   - Add a Pages Service Binding named `JALURMD_APP` pointing to `jalurmd-app-worker`.
   - Do not enable this middleware in the live Pages project until the Worker is deployed and tested.

2. **Create an isolated Worker build**
   - Add a separate Cloudflare Vite configuration using `@cloudflare/vite-plugin`.
   - Keep the current Netlify Vite configuration and `netlify.toml` unchanged.
   - Add a separate Wrangler configuration for `jalurmd-app-worker`, with `workers_dev: false`.

3. **Adapt server runtime**
   - Resolve secrets and bindings from Cloudflare's `cloudflare:workers` environment, not module-scope `process.env` reads.
   - Use the Hyperdrive connection string for the existing PostgreSQL driver.
   - Preserve Better Auth and its existing identity model.
   - Port the Nitro-only PWA middleware behaviour to a runtime-neutral/TanStack-compatible implementation.
   - Review all Node-only imports and any packages that are not Workers-compatible.

4. **Verify before connecting Pages**
   - Run typecheck, unit tests, Cloudflare Vite build, and Wrangler local preview.
   - Test SSR, static assets, server functions, auth sign-in/callback/session, database reads/writes, and PWA manifest/install handling.
   - Use a non-production database target for integration tests.

5. **Connect the existing Pages hostname**
   - Deploy the Worker privately (no public `workers.dev` route).
   - Configure the Pages Service Binding `JALURMD_APP`.
   - Deploy the Pages proxy middleware.
   - Verify `https://jalurmd.pages.dev` end to end.
   - Keep the Pages project available for rollback and leave Netlify untouched.

## Required Cloudflare-side setup

The following actions require the Cloudflare dashboard or a Cloudflare API token; no Cloudflare account-management connector is available in this workspace:

- Create a Hyperdrive configuration for the app's PostgreSQL database.
- Configure Worker secrets (Better Auth and broker credentials). The database URL is supplied by the Hyperdrive binding, not copied into a Git secret.
- Deploy the Worker.
- Add a Pages Service Binding named `JALURMD_APP` to the existing `jalurmd` Pages project, targeting `jalurmd-app-worker`.

Do not put database URLs, Better Auth secrets, broker secrets, or API tokens in Git.

## Safety / current status

- This branch is isolated from `main` and from the Netlify production deployment.
- The Pages middleware is only a bridge scaffold. It will not work until the service binding exists.
- No Cloudflare deployment, DNS change, Pages setting, database change, or production secret has been modified.
- Do not merge this branch or enable the middleware until the Worker runtime adaptation and end-to-end checks are complete.
