# JalurMD Decision Log

Last updated: 2026-12-07

| ID | Decision | Status | Rationale / notes |
|---|---|---|---|
| D-001 | JalurMD Locum is hybrid: owner-operated launch with marketplace-ready architecture | User-confirmed | Start with the owner's independent GP locum service; allow additional doctors later |
| D-002 | Nationwide Malaysia | User-confirmed | Geographic scope |
| D-003 | General Practice (GP) | User-confirmed | Initial clinical scope |
| D-004 | Clinics and private hospitals are target clients | User-confirmed | Both facility types are in scope |
| D-005 | Fixed-rate preference | User-confirmed | Exact rate and unit remain undecided |
| D-006 | Build upon the existing JalurMD telehealth website | User-confirmed | Preserve the existing ecosystem |
| D-007 | Integrated /locum entry plus dedicated Locum app/subdomain | Proposed | Canonical domain and deployment approach need verification |
| D-008 | Checkpoint approximately every 3,000 conversation words, plus milestones | User-confirmed | Supports smaller-context models |
| D-009 | GitHub master storage and Markdown canonical format; ZIP exports desired | Accepted | Markdown vault being added; ZIP not yet generated |
| D-010 | Do not assume Supabase is production database | Technical safeguard | Previous access attempt failed; current code shows PostgreSQL/Kysely and PGlite |
| D-011 | Locum schema is additive and separate from telehealth clinical tables | Implementation draft committed | `migrations/0003_locum.sql`; not applied pending review/testing |
| D-012 | Locum roles are separate doctor profiles, facility-scoped memberships and explicit platform-admin grants | Implementation contract committed | Do not expand existing `profiles.role` for marketplace permissions |
| D-013 | First Locum milestone is authenticated doctor and facility onboarding | Implemented in development branch | Doctor profile remains private; facility and credential verification remain pending until manual review |

## Open decisions
- Confirm canonical JalurMD domain and hosting.
- Decide whether dedicated Locum subdomain is needed at launch or later.
- Confirm fixed-rate amount and rate unit.
- Confirm payment flow and any platform fee.
- Confirm credential verification process and required documents.
- Confirm cancellation, replacement, no-show and dispute policy.
- Confirm Manychat workspace/channel and WhatsApp Business setup.
- Clarify whether Supabase is intended for a separate future service or is out of scope.
- Obtain appropriate review of Malaysian healthcare, professional registration, privacy and contractor/employment obligations.

## Change protocol
Add new decisions with unique IDs. Never silently overwrite an earlier decision. When reversing a decision, mark it superseded and link the replacement.
