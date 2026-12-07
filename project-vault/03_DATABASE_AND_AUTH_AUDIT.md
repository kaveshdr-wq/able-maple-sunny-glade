# JalurMD — Database and Authentication Audit

Audit date: 2026-12-07
Repository: kaveshdr-wq/able-maple-sunny-glade
Branch: locum-development
Branch head at audit: f89a9aec1392867caa28d587121afeea20fec87a
Base branch: main (c28fd94e533de79bb2b852c50a32c005d5a4ffa3)
Branch comparison: 7 commits ahead, 0 behind; all 7 commits are continuity-vault documents. No application-code changes on this branch at the time of audit.

Scope: static source review of migrations, database bootstrap, Better Auth configuration, middleware and existing clinic server functions. No production database was queried and no patient records were accessed.

## 1. Database backend and migration lifecycle

Verified in src/lib/db.ts:
- dbSource is "neon" when a non-empty DATABASE_URL is configured.
- Otherwise the app uses PGlite, an embedded PostgreSQL-compatible database for preview/local use.
- Both expose a common server-only SQL interface.
- PGlite applies SQL files matched by /migrations/*.sql at bootstrap.
- The Neon migration script scripts/migrate.mjs reads the top-level migrations directory and applies pending .sql files transactionally.
- Applied migration filenames are recorded in _migrations.
- scripts/migration-plan.mjs sorts migration names and deduplicates by basename.
- The migration glob / readdir is non-recursive. migrations/auth/ is not automatically applied from its nested directory.

Important consequence:
- Add new application schema in a new ordered top-level migration (the next apparent sequence is 0003_locum.sql, subject to rechecking the live branch before writing).
- Do not edit the generated Better Auth migration by hand.
- Do not put a new migration only under migrations/auth/ and assume it will run.
- Do not run migrations against production until the target database and deployment process are verified and approved.

## 2. Existing schema observed

migrations/0001_auth.sql defines Better Auth identity/session tables:
- "user"
- "session"
- "account"
- "verification"

The root migration and migrations/auth/0001_auth.sql were verified to have identical contents at audit time.

migrations/0002_clinic.sql defines:
- profiles: user_id primary key, full_name, role (text default 'patient'), preferred_language, ic_number, phone, date_of_birth, gender, allergies, medications, created_at.
- doctor_availability: id, doctor_id, day_of_week, start_time, end_time.
- appointments: doctor_id, patient_id, scheduled_at, duration, status, reason/history, meeting_link, clinical fields, consent/identity flags, mode, created_at.
- shared_files: appointment_id, uploaded_by, file metadata and content.
- saved_articles: user_id and PubMed article/note data.
- issued_documents: doctor_id, patient name, document type and payload.

The current schema has limited foreign-key and database-level role/state constraints in the clinic migration. Existing server logic supplies some of the access checks.

## 3. Authentication model

Verified in src/lib/auth/server.ts and src/lib/auth/verify.server.ts:
- Better Auth runs at this app's own /api/auth/* endpoint.
- Federated sign-in is brokered; the app maintains its own session.
- Auth uses the configured Postgres database when DATABASE_URL exists, or the same PGlite instance as app data in preview.
- The auth flag is controlled by VITE_AUTH_ENABLED.
- With auth disabled and a real DATABASE_URL configured, requireUserId fails closed rather than assigning all visitors a shared dev identity.
- The preview may forward a bearer session token because iframe cookies are partitioned; deployed requests use the app's session cookie.

Verified in src/lib/auth/middleware.ts:
- authMiddleware forwards the preview bearer token where needed.
- Server middleware checks same-site request isolation.
- It calls requireUserId and passes the verified context.userId to the handler.
- Repository guidance says all authenticated server functions that touch per-user data must use authMiddleware and scope data by context.userId, never a client-supplied ID.

## 4. Existing clinic permission pattern

Verified in src/lib/server/clinic.ts:
- Most patient/doctor data functions use authMiddleware.
- User profile operations are scoped to context.userId.
- Appointment listing and file access check whether the current user is the appointment's doctor or patient.
- Doctor-only operations check profiles.role === 'doctor'.
- Patient cancellation is restricted to pending appointments.

Observed architectural limitations to address before marketplace implementation:
- profiles.role is a single free-text role, currently typed as patient | doctor. It is not a multi-role or organisation-scoped permission model.
- doctorRow() selects one global doctor profile (LIMIT 1), and claimClinician() enforces a single claimed clinician. The existing clinic product is therefore not yet a multi-doctor marketplace model.
- Existing doctor availability is attached to a doctor_id, but the app's slot-discovery flow resolves one global doctor.
- getClinicHours() is a public server function returning all doctor_availability rows; assess whether that is intended before adding any private availability or roster data.
- searchPubmed() is public and does not touch per-user records.
- The current appointment, shared-file and patient profile tables contain clinical/personal data. Locum should not reuse them for facility staffing workflows.

## 5. Design implications for JalurMD Locum

Do not expand the current profiles.role field into an ad hoc role system.

Prefer a separate Locum domain model linked to the existing authenticated user identity:
- doctor_profiles for professional marketplace profiles.
- doctor_credentials for registration/licence verification records, with restricted access.
- facilities and facility_sites for clinic/hospital organisations and branches.
- facility_memberships for organisation-scoped facility staff permissions.
- locum_shifts, shift_applications and bookings for the staffing lifecycle.
- verification_reviews and audit_events for controlled administration.
- notifications for message delivery state, without storing provider secrets.

A user may have more than one Locum role only through explicit role/membership records. Every facility operation must be scoped to a facility membership verified server-side. Do not trust organisation IDs supplied by the browser.

Keep Locum staffing records separate from patient clinical records. Store only the professional data needed for verification and matching. Never copy patient records into the vault.

## 6. Constraints and unresolved items

- Static source inspection does not prove which live production database is currently configured. Verify environment configuration by presence/name only, never reveal secret values.
- Supabase is not confirmed as active; previous connection attempt failed.
- No live database connection or production data inspection was performed during this audit.
- No migrations were created or applied.
- No app code was changed.
- The repository's AGENTS.md is tailored to its original App Builder workspace. Read it before code changes and preserve its explicit integration/runtime constraints, but distinguish workspace-specific instructions from provider-neutral project requirements.
- No AGENTS.project.md file was present in the inspected branch tree.

## 7. Recommended next implementation step

Before writing 0003_locum.sql:
1. Map the existing user identity and profile records to the new Locum domain without duplicating auth identities.
2. Agree the minimum doctor and facility onboarding fields.
3. Define facility membership roles and the server-side authorization matrix.
4. Decide credential verification status and who can view sensitive credential fields.
5. Then prepare a migration proposal and review it before applying to any shared or production database.

Audit conclusion: the existing identity and database infrastructure can support Locum, but the current clinic schema and single-doctor assumptions should not be reused as the marketplace permission model.


## 8. Implementation action taken — 2026-12-07
An additive schema draft now exists at `migrations/0003_locum.sql` on `locum-development`. It creates the Locum domain tables and relational constraints without modifying the existing telehealth tables. The permission/onboarding contract is recorded in `project-vault/04_LOCUM_PERMISSION_AND_ONBOARDING.md`.

This migration has not been executed. No live database was queried or changed. No application code, server authorization guards, onboarding screens, storage integration or WhatsApp integration have been implemented. Do not deploy/merge into an environment whose build runs migrations against a shared database until reviewed and tested.
