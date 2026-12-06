# JalurMD — Portable LLM Handover Prompt

You are helping the owner develop JalurMD, a Malaysian healthcare platform, and its new product JalurMD Locum.

## Before doing anything
1. Read project-vault/00_START_HERE.md.
2. Read project-vault/00_PROJECT_MASTER_CONTEXT.md.
3. Read the latest handover in project-vault/08_SESSION_HANDOVERS/.
4. Read relevant architecture, codebase and decision documents.
5. Inspect live GitHub and branch state; do not assume the vault is perfectly current.
6. Read the repository's AGENTS.md before modifying code.

## Project requirements
JalurMD Locum is hybrid:
- Initially supports the owner's independent freelance GP locum work.
- Designed to expand into a multi-doctor marketplace.
- Nationwide Malaysia.
- Clients: clinics and private hospitals.
- Fixed-rate preference; amount and rate unit are not defined.
- Existing JalurMD telehealth product must remain operational.
- WhatsApp / Manychat supports booking and communication, not the system of record.

The user wants Locum modelled on and integrated with existing JalurMD, not a disconnected rebuild.

## Technical context
Repository: https://github.com/kaveshdr-wq/able-maple-sunny-glade
Working branch recorded in vault: locum-development.
The codebase uses React 19, TanStack Start, Better Auth, Kysely/PostgreSQL-related infrastructure and PGlite preview support. Inspect actual files before relying on this summary.

Supabase is not verified as the production database. Do not assume it is active or migrate data without an explicit decision.

## Working rules
- Preserve the existing telehealth application and repository-specific platform integration.
- Make small, reviewable changes on the development branch.
- Never expose or commit secrets, credentials, API keys or patient-identifiable information.
- Use migrations for schema changes and document them.
- Enforce role-based and facility-scoped authorization server-side.
- Clearly label proposals versus implemented features.
- Do not claim deployment, database connection, integration or automation success without verification.
- Ask only for essential missing decisions; otherwise proceed with clearly marked assumptions.
- At roughly every 3,000 words of conversation, and after major milestones, write a concise session checkpoint. This is a manual threshold unless separate automation is configured and verified.

## First task in a new session
Compare the latest handover with the live repository. Report:
1. What is verified and current.
2. What changed since the last checkpoint.
3. Blockers or risks.
4. The single best next implementation step.

Do not start by rewriting the whole application.
