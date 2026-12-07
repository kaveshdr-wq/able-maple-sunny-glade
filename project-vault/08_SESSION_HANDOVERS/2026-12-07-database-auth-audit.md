# Session Handover — 2026-12-07 (Database/Auth Audit)

## User objective
Continue building JalurMD Locum on the existing JalurMD repository. Keep the existing telehealth production experience untouched during development.

## Confirmed product decisions
- Hybrid model: owner's own independent GP locum service first, marketplace-ready later.
- Nationwide Malaysia.
- GP scope.
- Target facility clients: clinics and private hospitals.
- Fixed-rate preference; amount and rate unit still undecided.
- Existing JalurMD telehealth should continue operating.
- Option C: integrated JalurMD entry point plus a dedicated Locum platform.
- Continuity checkpoints: approximately every 3,000 words of conversation plus major milestones.

## Repository state verified
- Private repository: kaveshdr-wq/able-maple-sunny-glade.
- Default branch: main.
- Working branch: locum-development.
- locum-development HEAD: f89a9aec1392867caa28d587121afeea20fec87a.
- main HEAD: c28fd94e533de79bb2b852c50a32c005d5a4ffa3.
- locum-development is 7 commits ahead and 0 behind main. Those 7 commits are vault documents only.
- No application code, schema or production environment was changed during this audit.

## Technical audit findings
- Database selection: Neon when DATABASE_URL is set; otherwise PGlite embedded preview/local database.
- Migration source: top-level migrations/*.sql. Both Neon migration script and PGlite bootstrap apply top-level files; applied names are recorded in _migrations. Nested migrations/auth/ is not traversed.
- Existing migrations: 0001_auth.sql (Better Auth identity/session schema) and 0002_clinic.sql (profiles, doctor_availability, appointments, shared_files, saved_articles, issued_documents).
- Better Auth owns identity and sessions. authMiddleware verifies request identity and supplies context.userId to protected server functions.
- Current profile role is a simple text field typed patient | doctor.
- Current clinic code assumes one clinician via doctorRow() LIMIT 1 and claimClinician() singleton claim.
- Most patient/doctor server functions use authMiddleware and scope records to context.userId or appointment participation.
- getClinicHours() is public and returns doctor_availability; assess whether that is intended before adding roster data.
- Existing clinic tables contain patient/clinical data. Keep Locum staffing data separate.
- Supabase is not verified as the production database; prior connection attempt failed.
- No production database was queried; no patient records were accessed.

## Audit document
Read project-vault/03_DATABASE_AND_AUTH_AUDIT.md for file-level details and design implications.

## Next actions
1. Define Locum roles and facility membership model without altering profiles.role.
2. Agree minimum onboarding fields for doctors and healthcare facilities.
3. Define professional credential verification and access restrictions.
4. Draft (but do not yet apply) a new top-level Locum migration, likely 0003_locum.sql after rechecking current migration sequence.
5. Build onboarding and role-gated server functions on the existing Better Auth identity.

## Resume instruction
Read 00_START_HERE.md, 00_PROJECT_MASTER_CONTEXT.md, this handover, 03_DATABASE_AND_AUTH_AUDIT.md and AGENTS.md before implementation. Preserve the existing telehealth experience. Do not assume the planned Locum schema is implemented.
