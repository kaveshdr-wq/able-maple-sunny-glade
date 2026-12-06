# Codebase and Technical Inventory

Last inspected: 2026-12-06 — branch locum-development

## Repository facts
- Repository: https://github.com/kaveshdr-wq/able-maple-sunny-glade
- Visibility: private.
- Default branch: main.
- Working branch locum-development exists.
- Connected GitHub integration reports push/admin permissions.

## Inspected files and modules
- AGENTS.md: project-specific development contract; read fully before application changes.
- package.json: React 19, TanStack Start stack, Better Auth, Kysely, pg, PGlite, Tailwind v4 and Vite 8.
- startup.sh: present; preserve it and its runtime contract.
- src/router.tsx, src/routes/__root.tsx and src/routes/index.tsx: routing and app shell.
- src/components/clinic-app.tsx, health-hub.tsx and care-navigator.tsx: existing app surfaces.
- src/lib/db.ts, src/lib/clinic.ts and src/lib/server/clinic.ts: database and clinic functionality.
- src/lib/auth/: authentication and identity/session infrastructure.
- src/routes/api/auth/$.ts: auth API route.

## Constraints recorded in AGENTS.md
- App is built around TanStack Start and Vite.
- Keep current platform integration and preview bridge.
- Do not remove PWA/platform injector, platform chrome or preview-host bridge.
- Preserve startup.sh and runtime conventions.
- Do not create environment files or commit secrets.
- Follow existing authentication/database contracts.
- Do not broadly replace framework or scaffold.

These constraints are specific to this repository's workspace. Every coding agent must review the full current AGENTS.md before editing.

## Database observations
- package.json includes kysely, pg and @electric-sql/pglite.
- src/lib/db.ts and migration scripts exist.
- This confirms PostgreSQL-related infrastructure and embedded PGlite support, but does not prove which hosted database serves production.
- Supabase is not verified as the active database. A previous connection attempt was denied.

## Inspect before implementation
1. Current migrations and database schema.
2. src/lib/db.ts and relevant server modules.
3. Existing user, doctor and clinic models and permission boundaries.
4. Auth middleware and server-function patterns.
5. Existing route structure and UI design tokens.
6. Deployment configuration and environment variable names only, never values.
7. Current branch head and file state before every write.

Do not infer that Supabase is active, Manychat is connected to WhatsApp Business, Locum is implemented, or a planned subdomain is live.
