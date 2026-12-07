# Session Handover — 2026-12-07 (Locum Onboarding Implementation)

## Product milestone
JalurMD Locum now has its first application-level onboarding slice on the `locum-development` branch. This remains separate from the existing telehealth patient and clinical tables.

## Implemented in source
- `src/lib/server/locum.ts`
  - Authenticated `getLocumOnboarding` reads the signed-in user's own Locum doctor profile and active facility memberships.
  - Authenticated `saveLocumDoctorProfile` creates/updates a GP locum profile and stores MMC registration reference plus APC expiry metadata.
  - Authenticated `registerLocumFacility` creates a clinic/private-hospital organisation, first site, active owner membership and audit event in a single SQL statement using data-modifying CTEs.
  - Server handlers use `authMiddleware`, scope user reads/writes to verified `context.userId`, validate key fields server-side, and do not accept a client-supplied owner/doctor ID.
- `src/routes/locum.tsx`
  - Responsive doctor onboarding form and clinic/private hospital registration form.
  - Signed-out visitors are prompted to sign in.
  - Existing doctor/facility status is shown.
  - UI explicitly states that secure document upload and manual credential review are not enabled yet.
- `src/routeTree.gen.ts` registers `/locum`.
- `src/components/site-chrome.tsx` adds a Locum navigation entry; the existing homepage hero also links to Locum.
- APC expiry input is validated as a real calendar date on the server.
- `migrations/0003_locum.sql` remains additive and separate; the verification-review check was simplified to a boolean exclusive-or constraint.

## Safety and limits
- Doctor profile defaults to private.
- Facility and credential records default to pending verification.
- No credential documents are uploaded or stored.
- No public doctor directory or facility search exists yet.
- No shift publication, applications, booking lifecycle, payment, invoicing, WhatsApp/Manychat notifications or admin review UI exists yet.
- No migration was applied to a database.
- No production/shared database was queried or changed.
- No build, typecheck, migration test or browser QA was run because this session used repository file operations only and did not have the project's runnable workspace.
- No deployment was performed. Do not merge/deploy or run the build against a shared/production `DATABASE_URL` until the migration is tested in an isolated database. The package build script runs migrations.

## Next implementation stage
1. Validate `0003_locum.sql` and the onboarding SQL statements against an isolated PostgreSQL/PGlite database.
2. Run typecheck/build and browser QA in the actual project workspace; repair any findings.
3. Implement private credential document storage and a review queue with restricted access.
4. Implement facility site management, shift creation, applications and booking state transitions with facility-scoped authorization and audit coverage.
5. Add notification preferences and WhatsApp/Manychat only after the provider/channel setup is verified.

## Branch
- Repository: `kaveshdr-wq/able-maple-sunny-glade`
- Branch: `locum-development`
- Latest commit is available from the branch history; inspect live GitHub before resuming.
