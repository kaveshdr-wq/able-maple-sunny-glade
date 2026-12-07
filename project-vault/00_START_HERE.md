# JalurMD Project Continuity Vault

Purpose: preserve project strategy, technical state, decisions and next actions across AI platforms and context windows.

## Resume protocol
1. Read this file.
2. Read 00_PROJECT_MASTER_CONTEXT.md.
3. Read the latest handover in 08_SESSION_HANDOVERS.
4. Read relevant architecture, codebase and decision documents.
5. Verify live GitHub, database, integration and deployment state before acting.

## Checkpoint trigger
Create a compact checkpoint after approximately **3,000 words of conversation**, plus an additional checkpoint at every major milestone, deployment, schema change, integration change or significant decision.

This is a manual conversation-level convention, not an automatic cross-platform word counter. At each checkpoint update the latest handover, decision log and verified technical state. Keep the handover compact; detailed history belongs in the vault.

## Safety
- Never commit API keys, passwords, tokens, credentials, environment files or patient-identifiable information.
- Store schema and migration history, not production patient records.
- Distinguish verified facts, user decisions, proposals and assumptions.
- Do not treat planned integrations, domains or deployments as live.
- Preserve the existing telehealth service. Do not change production without explicit approval.

## Repository
- Code repository: https://github.com/kaveshdr-wq/able-maple-sunny-glade
- Working branch: locum-development
- Vault directory: project-vault/
- Default branch: main (verified 2026-12-06)

## Contents
- 00_PROJECT_MASTER_CONTEXT.md — project brief and confirmed requirements
- 01_CODEBASE_AND_TECHNICAL_INVENTORY.md — inspected repository facts and cautions
- 02_ARCHITECTURE_AND_DATABASE.md — target architecture and proposed data model
- 03_DATABASE_AND_AUTH_AUDIT.md — database, migrations and authentication audit
- 04_LOCUM_PERMISSION_AND_ONBOARDING.md — roles, permission matrix and onboarding contract
- migrations/0003_locum.sql — additive Locum schema (not applied)
- src/lib/server/locum.ts and src/routes/locum.tsx — first authenticated onboarding milestone
- 07_DECISION_LOG.md — durable decisions and open questions
- 09_LLM_HANDOFF_PROMPT.md — provider-neutral prompt
- 08_SESSION_HANDOVERS/ — chronological compact checkpoints
- Latest checkpoint: 08_SESSION_HANDOVERS/2026-12-07-onboarding-implementation.md

Markdown is canonical. ZIP exports are generated from the Markdown vault when requested. Master storage is this private GitHub repository. Initial documents do not mean Locum features have been implemented or deployed.
