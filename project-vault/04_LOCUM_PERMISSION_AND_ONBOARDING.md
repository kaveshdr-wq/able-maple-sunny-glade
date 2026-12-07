# JalurMD Locum — Roles, Permissions and Onboarding Contract

Status: implementation contract draft for the first Locum schema.
Related migration: migrations/0003_locum.sql
Branch: locum-development

## Identity and role model
All users authenticate through the existing Better Auth identity. Locum roles are additive domain records, not values in the existing profiles.role field.

- Doctor: has a locum_doctor_profiles row linked one-to-one to the authenticated user.
- Facility member: has an active locum_facility_memberships row for a specific facility.
- Platform administrator: has an explicit locum_platform_admins row. Never allow self-service admin grants.
- One user may be a doctor and a member of one or more facilities. Facility permissions are scoped to each membership.

## Permission matrix

| Action | Doctor | Facility owner/manager | Scheduler | Finance | Viewer | Platform admin |
|---|---|---|---|---|---|---|
| Create/edit own doctor profile | Own only | No | No | No | No | Support/verification only |
| Upload own credential | Own only | No | No | No | No | Review access |
| View credential document | Own record | No | No | No | No | Restricted reviewer only |
| Register facility | No | Creates pending facility | No | No | No | Can verify |
| Manage facility profile/sites | No | Yes, own facility | Limited site fields | No | Read only | Oversight |
| Invite/manage facility members | No | Yes, own facility | No | No | No | Oversight |
| Create/edit/publish shifts | No | Yes | Yes, own facility | No | No | Moderation |
| Browse/apply to published shifts | Verified own profile | No | No | No | No | Support |
| Review applications | No | Yes | Yes, own facility | No | Read only | Oversight |
| Confirm/cancel booking | Own booking actions | Yes, own facility | Yes, own facility | No | Read only | Dispute/support |
| View agreed compensation | Own booking | Yes, own facility | Operational view | Yes, own facility | No | Audit only |
| View audit trail | Own activity summary | Facility-scoped | Facility-scoped | Financial events only | No | Full controlled access |

## Mandatory server-side authorization rules
1. Every authenticated Locum server function uses the existing authMiddleware and derives the user ID only from verified context.userId.
2. Never accept doctor_profile_id, facility_id, actor_user_id or role from the client as proof of authority. Resolve them against the verified user and database membership.
3. Facility actions require an active membership on the target facility. Check the membership role against the specific action.
4. Doctor actions require the doctor profile's user_id = context.userId. Credential upload and profile edits are own-record only.
5. Shift publication and booking acceptance require a verified facility and an active site belonging to that same facility.
6. Only verified doctors can apply to shifts. Recheck credential status and expiry at application and booking confirmation.
7. Only users in locum_platform_admins can perform platform-wide verification or suspension.
8. Credential document keys and registration references are restricted fields. Never return them in public doctor search or general facility dashboards.
9. WhatsApp / Manychat is a notification and intake channel, never the authority for identity, booking status or permission.
10. Record privileged changes and booking lifecycle transitions in audit/event tables.

## Onboarding sequence

### Doctor
1. Authenticate.
2. Create a private GP doctor profile.
3. Submit MMC registration and current APC evidence, plus any other credential requirements approved by the platform owner.
4. Store evidence in private object storage; the database holds only a storage key and metadata.
5. Admin reviews and records a decision.
6. When verified, doctor may set availability and apply for published shifts.

The schema supports MMC/APC records but does not assert a final regulatory checklist. Confirm required documents and validation process before launch.

### Healthcare facility
1. Authenticate and create facility record with type clinic or private hospital.
2. Create the first facility membership as owner in the same server-side transaction.
3. Add one or more facility sites.
4. Submit facility verification information.
5. Admin verifies the facility.
6. Owner invites managers, schedulers, finance or viewers.
7. Verified facility can publish GP shifts.

### Platform administrator
- Admin access is provisioned manually by a trusted operator through a controlled process.
- Never expose an admin signup route.
- Log every review decision, credential access, suspension and sensitive correction.

## Important design boundaries
- Do not alter existing profiles.role.
- Do not reuse telehealth appointments, patient profiles, clinical notes or shared_files for Locum.
- Do not store patient data in Locum.
- Do not place credential files in public storage or commit them to Git.
- Do not treat registration-reference presence as proof of validity.
- No payment processing, escrow, fees or invoicing is implemented by this schema.
- Fixed rates are represented in MYR with hourly/per_shift/daily units; owner must still choose the default commercial unit and amount before public launch.
- Database constraints are not a substitute for server-side authorization. No RLS policies are introduced in this migration because this app's current DB access pattern is server-side via its SQL layer; all access must pass through verified server functions.

## Required implementation order after this schema
1. Add typed Locum domain helpers and server authorization guards.
2. Implement doctor profile and credential onboarding.
3. Implement facility registration, membership and site management.
4. Implement shift publication, discovery and applications.
5. Implement booking transitions and event/audit recording.
6. Add private document storage after provider and retention policy are chosen.
7. Add WhatsApp provider integration after channel/webhook permissions are verified.
