# JalurMD: staged Supabase integration (development only)

## Cost-free development workaround

The Supabase paid database branch is not required to prepare or test the application-side integration. This branch keeps the existing Better Auth identity/session system and uses the app's existing PGLite fallback for development. No Supabase SQL, Storage bucket, policy, key, or production environment variable has been changed.

## Intended deployment architecture

- Better Auth remains the sole identity/session authority. User IDs remain TEXT.
- The app uses its existing server-only PostgreSQL access layer for profiles, appointments, availability, and file metadata.
- Supabase Storage is private. A server-only adapter will upload, download via short-lived signed URLs, and delete objects only after checking the current Better Auth session and appointment participant permissions.
- No browser Supabase client and no Supabase Auth dependency are introduced.
- The Supabase service-role key must exist only in server environment variables. It must never use a `VITE_` prefix, be returned from a server function, or be embedded in client bundles.
- The existing public `consultation-files` bucket is not reused or modified.

## Staged SQL

`supabase/staged-migrations/20261216_private_consultation_storage.sql` creates a separate private bucket with a 10 MiB upload limit and a conservative MIME allowlist. It deliberately defines no end-user Storage policies: Better Auth sessions are not Supabase Auth JWTs, so policies based on `auth.uid()` would not authenticate the app's users. All object access must go through a server-side authorization check.

This SQL is intentionally outside `migrations/`, so the app's automatic migration runner cannot apply it during a build.

## Why the actual Supabase connection is not enabled yet

The linked Supabase project contains existing `public` tables and permissive Storage policies. The current app's migration runner applies SQL to the configured database automatically. Pointing the existing production `DATABASE_URL` at that project before an isolated schema and migration strategy are verified risks collisions and unintended production changes.

## Safe next steps

1. Configure a separate development Supabase project (or approve a paid Supabase branch) and use its credentials only in a non-production deployment.
2. Apply the staged private-bucket SQL there.
3. Implement and test the server-only Storage adapter against that bucket.
4. Reconcile the app's Better Auth and clinic schemas in an isolated Postgres schema; do not reuse the existing public tables by name.
5. Test patient/doctor access, cross-appointment denial, expired signed URLs, MIME/size limits, deletion, and missing-secret fail-closed behaviour.
6. Only after review, configure the production environment and schedule a separate production migration.

## Current status

- The existing Better Auth + PGLite/Neon application path remains in place.
- Consultation uploads now have server-side MIME allowlisting, base64 integrity checks, file-signature checks for PDF/JPEG/PNG/WebP, a 700 KB decoded-size cap, and filename sanitisation before database persistence.
- The client file picker is aligned with the server allowlist.
- The private Supabase Storage bucket SQL remains staged only; no Supabase project has been changed and no Storage adapter is active.
- The Vercel preview for this branch built successfully. This does not constitute an end-to-end upload test.
- The live Supabase project and JalurMD production deployment remain unchanged.
