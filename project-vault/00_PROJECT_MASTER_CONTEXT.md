# JalurMD — Master Project Context

Last reviewed: 2026-12-06

## 1. Vision
JalurMD is the user's healthcare platform. The existing telehealth product must remain operational while the wider JalurMD ecosystem is expanded. The next initiative is **JalurMD Locum**, a platform for arranging freelance GP locum work in Malaysia.

This vault is the durable project record and should be portable across AI providers.

## 2. Confirmed JalurMD Locum requirements
- Product: JalurMD Locum.
- Geography: nationwide Malaysia.
- Clinical scope: General Practice (GP).
- Target clients: clinics and private hospitals.
- Doctor's employment model: independent.
- Rate preference: fixed rates; exact amount and rate unit remain undecided.
- Operating model: **hybrid** — launch around the owner's own locum service, with architecture capable of expanding into a multi-doctor marketplace.
- Existing JalurMD telehealth continues separately.
- Locum should be modelled on and integrated with the existing JalurMD experience.
- Manychat / WhatsApp is intended to support booking and communication, but is not the entire platform.

## 3. Proposed product surfaces — not verified live
The user has referenced both https://jalurmd.netlify.app/ and https://jalurmd.pages.dev/. Confirm the canonical domain and hosting before changing links.
- Integrated entry point: proposed /locum route.
- Dedicated surface: proposed locum.jalurmd.com.
DNS, hosting and production routing have not been verified in this snapshot.

## 4. Primary user groups
1. Locum doctors: profiles, professional credential verification, availability, shift discovery/application and booking confirmation.
2. Healthcare facilities: clinic/hospital organisation profiles, shift publication, applicant review and booking confirmation.
3. Administrators: verification, moderation, support and operational oversight.
4. Telehealth patients: continue using the existing telehealth journey; not the primary Locum users.

## 5. Core workflows to design
- Doctor registration and professional credential verification.
- Facility and branch registration/verification.
- Shift creation with location, date, hours, requirements and fixed compensation.
- Doctor discovery/application or invitation.
- Facility review and booking confirmation.
- Notifications and WhatsApp handoff/automation.
- Shift completion, cancellation, feedback and audit history.
- Administrative review and support.

Credential requirements, cancellation rules, payment, invoicing, tax, insurance, indemnity and dispute handling remain to be specified. Do not invent policy.

## 6. Requested deliverables
Professional profile; Manychat/WhatsApp booking flow; detailed architecture; user journeys; database structure; implementation roadmap; continuity vault and compact handovers.

## 7. Existing technology — inspected repository facts
The private repository is kaveshdr-wq/able-maple-sunny-glade. The inspected branch is locum-development.
- React 19.
- TanStack Start / Router / Query.
- Better Auth is present.
- PostgreSQL-related code uses Kysely and pg.
- PGlite is present for embedded/preview use.
- Existing clinic-facing UI and server modules, authentication infrastructure, routes and database helpers exist.
- Build script runs the Vite build followed by database migration.
- Repository-specific AGENTS.md contains important development constraints. Read it before editing application code.

The repository is not a blank starter. Preserve the existing app shell, authentication and platform integration conventions. Do not replace the telehealth experience as part of Locum work.

## 8. Database and external service status
- Code indicates PostgreSQL/Kysely infrastructure and PGlite preview support. Inspect migrations and runtime configuration before deciding how Locum tables should be deployed.
- A Supabase project was previously referenced, but an earlier connection attempt failed with an authentication/authorization error. Supabase is **not verified as the active production database**.
- Manychat login was reported successful by the user; connected channel/platform was uncertain. WhatsApp Business connection and automation status are unverified.
- No production Locum schema is confirmed in this initial vault.

## 9. Current implementation status — 2026-12-06
- GitHub repository exists; default branch is main.
- Branch locum-development exists.
- Initial continuity vault documents are being added to project-vault/.
- No Locum marketplace features are confirmed implemented.
- No Locum-specific database migrations are confirmed.
- No dedicated Locum domain or production deployment is confirmed.
- No automated 3,000-word checkpoint mechanism is configured. This is a manual working convention unless separate automation is explicitly set up and tested.

## 10. Database/auth audit update — 2026-12-07
A static source audit has now been recorded in `03_DATABASE_AND_AUTH_AUDIT.md`. It confirms Neon/PGlite selection, top-level migration behaviour, Better Auth middleware and the existing single-clinician model. The Locum marketplace requires separate doctor profiles, facility memberships and facility-scoped permissions; do not repurpose `profiles.role` as a marketplace RBAC system. No production DB was queried and no schema or app code was changed during the audit.

## 11. Locum schema action — 2026-12-07
An additive migration draft, `migrations/0003_locum.sql`, has been committed to `locum-development`. It defines doctor profiles/credentials, facilities/sites/memberships, platform admin grants, doctor availability, shifts, applications, bookings/events, verification reviews, notifications and audit events. `project-vault/04_LOCUM_PERMISSION_AND_ONBOARDING.md` documents the role and onboarding contract. The migration has **not been applied** to any database, and no application server functions or UI have been implemented yet. Do not merge/deploy this branch to an environment whose build migration step points at a shared or production database until the migration is reviewed and tested.

## 12. Locum onboarding implementation — 2026-12-07
The first onboarding milestone is now committed on `locum-development`: `src/lib/server/locum.ts` provides authenticated, user-scoped doctor profile/credential-reference saving, facility registration with an initial site and owner membership, and onboarding retrieval. `src/routes/locum.tsx` provides the `/locum` onboarding UI; the route tree and shared navigation include it. The workflow stores MMC registration reference and APC expiry metadata only; private document upload, manual verification tooling, shift listings, applications, bookings, notifications and WhatsApp integration are not implemented. The doctor profile defaults to private and facilities/credentials default to pending verification. No migration was applied to a database, no build or browser QA was run, and no deployment occurred. The Locum migration remains a deployment gate.

## 13. Operating principles
Preserve telehealth continuity; launch owner-operated first but design for marketplace expansion; enforce distinct doctor, facility and admin permissions; protect credentials and patient data; record schema changes through migrations; distinguish implemented functionality from proposals; never expose secrets or patient information.
