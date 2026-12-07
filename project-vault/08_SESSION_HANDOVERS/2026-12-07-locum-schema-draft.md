# Session Handover — 2026-12-07 (Locum Schema Draft)

## Current product direction
JalurMD Locum is a hybrid GP locum service: launch around the owner's independent locum work, then expand to a multi-doctor marketplace. Nationwide Malaysia; target clients are clinics and private hospitals; fixed-rate preference. Existing JalurMD telehealth remains separate and must not be disrupted.

## Technical base verified
- Repository: kaveshdr-wq/able-maple-sunny-glade
- Working branch: locum-development
- Better Auth user identity is in the quoted `"user"` table (text id).
- Existing app data uses PostgreSQL-compatible SQL through Neon when DATABASE_URL exists and PGlite otherwise.
- Existing top-level migrations are auto-applied by the migration runner/build. Do not deploy an unreviewed migration into an environment using a shared or production DATABASE_URL.
- Existing `profiles.role` is patient/doctor and must not become the Locum marketplace RBAC model.
- Existing clinic code has single-clinician assumptions. Locum must be separate from patient/clinical tables.

## Action completed in this session
- Added `migrations/0003_locum.sql` on the development branch. It is additive and defines doctor profiles/credentials, facilities/sites/memberships, platform admin grants, doctor availability, shifts, applications, bookings/events, verification reviews, notifications and audit events.
- Added `project-vault/04_LOCUM_PERMISSION_AND_ONBOARDING.md` with the role matrix, onboarding sequence and mandatory server-side authorization rules.
- Updated the master project context, decision log, audit and vault index.
- The migration has **not** been applied to any database.
- No application server functions, UI, credential storage, WhatsApp integration or deployment have been implemented.
- No live database was queried or changed.

## Important safety gate
The package build script runs database migrations after the Vite build. A preview/deployment build using a shared DATABASE_URL could therefore apply a new top-level migration. Do not trigger such a build until the target database is known to be isolated or the migration is approved and tested.

## Next actions
1. Review and validate the SQL migration against PostgreSQL/PGlite in an isolated test database.
2. Add typed domain helpers and server-side guards using authMiddleware and verified context.userId.
3. Implement doctor profile/credential onboarding; keep documents in private storage after choosing a provider.
4. Implement facility registration and facility-scoped memberships.
5. Add shift/application/booking workflows and lifecycle tests.
6. Only then build UI flows and connect WhatsApp notifications.

## Current status
Schema draft committed; not deployed or applied. Application functionality remains unimplemented.
