# JalurMD Hybrid Patient Platform

## Product direction

JalurMD is evolving from a doctor-led telehealth website into a hybrid digital healthcare platform. The first release serves Dr Kavesh's own patients. The data model and permissions should allow additional verified doctors and participating clinics to be onboarded later without sharing records across providers.

The patient-facing experience and clinical workspace are separate surfaces over one permission-controlled backend.

## Current application baseline

The existing repository uses TanStack Start, React, Better Auth, Kysely/SQL helpers, and a Postgres-compatible data layer. `DATABASE_URL` selects Neon; PGlite is a local/preview fallback. Netlify builds with `npm run build` and publishes `dist`.

Existing functionality already includes email/password registration, patient/doctor profiles, appointment requests, availability, visit notes, shared files, patient profile details, and a doctor document generator. The patient account experience currently lives inside the shared `/clinic` dashboard.

Important existing gaps before clinical records can be released to patients:

- The `issued_documents` table stores `doctor_id`, `patient_name`, type and payload, but does not associate a document with a verified patient account or encounter.
- The document generator accepts free-text patient identity and can create an MC without a server-verified link to a qualifying encounter.
- Existing teleconsultation appointments are marked `mode = 'video'`; a historical in-person visit must not be inferred from a video appointment or a patient account.
- Patient access must be restricted to documents and encounters explicitly linked to their verified account.

## Target experience

### Patient portal

- Patient registration and sign-in.
- Identity verification and controlled matching to existing clinic records.
- Patient profile and consent management.
- Appointment requests and status tracking.
- Consultation history and clinician-released summaries.
- Secure prescription and referral downloads.
- Notifications and follow-up instructions.

### Clinical workspace

- Verified patient search and patient-record matching.
- Encounter creation, with encounter type explicitly recorded (in-person or teleconsultation).
- Contemporaneous clinical notes, examination findings, assessment and plan.
- Prescription and referral generation linked to the encounter.
- Document review, signing, release, revocation/correction and audit history.
- Appointment and availability management.

### Future multi-provider layer

Every clinical record, encounter and document must have a provider/clinic scope. A patient may have records with multiple providers, but one provider must not gain access to another provider's records merely because both participate in JalurMD. Additional clinicians require credential verification and explicit onboarding; public self-claiming of clinician privileges is not an acceptable onboarding process.

## Clinical document safeguards

A Medical Sick Certificate must not be issued solely because a patient previously attended a physical consultation or has a patient account. The issuing clinician must make an independent clinical decision based on an appropriate qualifying assessment and contemporaneous documentation. The platform must not permit an MC to be generated from a teleconsultation-only encounter where current MMC requirements prohibit it.

For implementation, the MC workflow is gated on a completed, authenticated in-person encounter and clinician confirmation of the relevant assessment. The system should preserve the clinical basis, encounter date, issuer identity, issue timestamp, document identifier, correction/revocation history and audit events. Regulatory requirements must be checked against current MMC and MOH guidance before enabling this workflow in production.

## Data model roadmap

Core entities:

- `users` / Better Auth identity
- `provider_organisations`
- `provider_memberships` (verified role and scope)
- `patient_profiles` (sensitive demographics; minimum necessary fields)
- `patient_identity_verifications` (verification method, status, verifier and timestamp)
- `patient_record_links` (verified linkage between an account and an existing clinical record)
- `appointments`
- `clinical_encounters` (encounter type, status, occurred-at time, provider, patient, notes)
- `clinical_documents` (patient, encounter, issuer, type, status, signed/released timestamps, secure storage key and integrity hash)
- `document_events` (created, signed, released, downloaded, corrected, revoked)
- `consents`
- `audit_events`

Use server-side authorization for every read/write. Never accept a client-supplied patient or provider ID as proof of access. Require verified account-to-patient linkage before showing legacy records. Avoid storing medical PDFs or identity documents as public static assets.

## Phased implementation

1. **Patient acquisition and navigation:** make patient account creation obvious, provide a patient-first registration route, and direct signed-in patients to the portal.
2. **Verified patient identity:** implement a controlled patient-record linking process; do not automatically attach historical records based on name or email alone.
3. **Patient record library:** add patient-scoped encounter summaries and documents with server-side access checks and audit events.
4. **Clinical encounter workflow:** distinguish in-person from teleconsultation encounters, record completion and clinician identity, and support contemporaneous notes.
5. **Prescriptions and referrals:** generate, sign, release and verify documents linked to a patient and encounter.
6. **MC workflow:** enable only after MMC/MOH compliance review and server-side enforcement of eligible encounter criteria.
7. **Multi-provider onboarding:** add verified provider organisations and scoped memberships; test cross-provider isolation before onboarding external clinicians or clinics.

## Release and deployment policy

The first implementation changes are kept on a feature branch for review. Do not connect production patient records, issue live medical documents, or deploy a partially implemented clinical-record workflow until the data model, identity verification, access controls, audit logging, backup/retention, security and regulatory review have been completed.