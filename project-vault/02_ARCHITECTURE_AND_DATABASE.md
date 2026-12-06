# JalurMD Locum — Target Architecture and Database Design

Status: **design draft, not an implemented schema**.

## 1. Architecture direction
Use a hybrid product model:
- Keep the existing JalurMD telehealth application and patient journey intact.
- Add a Locum entry point so both services feel part of one ecosystem.
- Build the Locum experience as a separable product surface that can scale independently.
- Launch around the owner's own GP locum service.
- Design entities and permissions so other verified doctors and facilities can join later.

Proposed URLs, subject to verification:
- Existing site: confirm whether jalurmd.pages.dev or jalurmd.netlify.app is canonical.
- Integrated route: /locum.
- Dedicated surface: locum.jalurmd.com.
These are proposals; DNS and deployment are not verified.

## 2. Logical components
1. Web application: public landing page, doctor onboarding/profile, facility onboarding/dashboard, shifts, applications, bookings and admin console.
2. Identity/access: reuse existing Better Auth only after reviewing its current model. Roles include doctor, facility staff/manager and platform admin. Facility membership must be organisation-scoped. Never trust client-supplied user or organisation IDs.
3. Domain services: credential verification, facility/branch management, shifts, applications/matching, booking lifecycle, notifications and audit.
4. Integrations: WhatsApp/Manychat after account/channel/API capability is confirmed. Email/SMS provider to be selected if needed. Payment integration is undecided.
5. Data: use the repository's established PostgreSQL/Kysely migration path unless a deliberate migration decision is made. Maintain PGlite preview compatibility where required. Do not add a second production database simply because a Supabase project exists.

## 3. Suggested core entities — conceptual only
Reconcile all fields and constraints with the current schema before creating migrations.
- users: reuse existing identity records.
- user_roles: scoped role grants, if needed.
- doctor_profiles: professional details, GP scope, contacts, biography and status.
- doctor_credentials: credential type, registration/licence identifier, authority, issue/expiry dates, verification status and reviewer metadata.
- doctor_availability: availability windows and preferred regions.
- facilities: clinic/hospital organisation and verification status.
- facility_memberships: user-to-facility relationship and facility-scoped role.
- facility_sites: branches/work locations.
- locum_shifts: site, date/time, GP requirements, fixed rate, currency, status and creator.
- shift_applications: doctor application and status history.
- shift_invitations: optional facility-to-doctor invitations.
- bookings: confirmed doctor-to-shift assignment and immutable agreed-terms snapshot.
- booking_events: lifecycle and audit history.
- notifications: delivery intent, channel, status and provider reference; never store access tokens.
- verification_reviews: admin review records.
- audit_events: security-sensitive actions.
- feedback: post-shift feedback with moderation/privacy controls.

## 4. Provisional lifecycle states
- Shift: draft → published → filled / cancelled / expired.
- Application: submitted → shortlisted / declined / withdrawn.
- Booking: pending confirmation → confirmed → completed / cancelled / disputed.
- Credential: pending → verified / rejected / expired.
Final states, transitions, cancellation windows, no-show policy and disputes need owner approval.

## 5. Security and privacy
- Separate doctor, facility and admin permissions.
- Enforce facility scope on every facility-side read/write.
- Verify professional credentials before doctors accept shifts; exact policy remains to be agreed.
- Keep credential documents private and access-controlled.
- Audit sensitive administrative actions.
- Avoid patient data in Locum workflows unless there is a defined clinical need and compliant data flow.
- Do not send confidential credential details or sensitive personal data through ordinary chat automation.
- Review Malaysian privacy, healthcare and professional obligations with appropriate specialists; this draft is not legal advice or compliance certification.

## 6. Fixed-rate booking model
Each shift should show fixed compensation and currency before application/acceptance. Store an immutable agreed-terms snapshot on booking.
Still undecided: rate unit (hourly/per shift/daily), payer/payee, platform fee, payment method, whether payments are on-platform, tax/invoice handling, cancellation/replacement/no-show terms.

## 7. WhatsApp / Manychat
WhatsApp is a communication channel, not the authoritative booking database.
1. User chooses Doctor or Healthcare Facility.
2. Bot captures minimal contact and intent.
3. Bot links to secure JalurMD onboarding or vacancy form for sensitive details.
4. Backend creates/updates records after authentication and validation.
5. Bot sends status update or secure link.
6. Booking status is read from the platform, not inferred from chat text.
Verify Manychat connection, WhatsApp Business number, templates, webhook/API capability and consent language before implementation.

## 8. Implementation sequence
1. Audit schema, auth and UI.
2. Confirm canonical JalurMD domain and hosting.
3. Define roles and facility membership.
4. Approve credential verification and privacy workflow.
5. Implement Locum landing page and entry route.
6. Implement doctor and facility onboarding.
7. Implement shifts, applications and booking lifecycle.
8. Add admin verification and audit trail.
9. Add WhatsApp automation and notifications.
10. Test permissions, lifecycle edge cases and mobile UX.
11. Deploy to preview/staging; obtain explicit approval before production changes.
12. Launch owner-operated service; expand marketplace access after operational validation.
