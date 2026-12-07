-- JalurMD Locum marketplace schema.
-- This migration is intentionally additive: it does not alter telehealth tables
-- or the existing profiles.role patient/doctor field.
-- Apply through the repository migration runner only after review and approval.

create table if not exists locum_doctor_profiles (
  id text primary key,
  user_id text not null unique references "user" ("id") on delete cascade,
  display_name text not null,
  professional_bio text,
  years_experience integer check (years_experience is null or years_experience >= 0),
  clinical_scope text not null default 'gp' check (clinical_scope = 'gp'),
  verification_status text not null default 'pending'
    check (verification_status in ('pending', 'under_review', 'verified', 'rejected', 'suspended')),
  profile_visibility text not null default 'private'
    check (profile_visibility in ('private', 'listed', 'unlisted')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists locum_doctor_profiles_status_idx
  on locum_doctor_profiles (verification_status, profile_visibility);

create table if not exists locum_doctor_credentials (
  id text primary key,
  doctor_profile_id text not null references locum_doctor_profiles (id) on delete cascade,
  credential_type text not null
    check (credential_type in ('mmc_registration', 'annual_practising_certificate', 'indemnity', 'qualification', 'other')),
  issuing_authority text,
  registration_reference text,
  issued_on date,
  expires_on date,
  document_storage_key text,
  verification_status text not null default 'pending'
    check (verification_status in ('pending', 'under_review', 'verified', 'rejected', 'expired')),
  reviewer_notes text,
  verified_by text references "user" ("id") on delete set null,
  verified_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (expires_on is null or issued_on is null or expires_on >= issued_on)
);
create index if not exists locum_doctor_credentials_doctor_idx
  on locum_doctor_credentials (doctor_profile_id);
create index if not exists locum_doctor_credentials_status_idx
  on locum_doctor_credentials (verification_status, expires_on);

create table if not exists locum_facilities (
  id text primary key,
  legal_name text not null,
  display_name text not null,
  facility_type text not null check (facility_type in ('clinic', 'private_hospital')),
  registration_reference text,
  verification_status text not null default 'pending'
    check (verification_status in ('pending', 'under_review', 'verified', 'rejected', 'suspended')),
  created_by text not null references "user" ("id") on delete restrict,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists locum_facilities_status_idx
  on locum_facilities (verification_status, facility_type);

create table if not exists locum_facility_sites (
  id text primary key,
  facility_id text not null references locum_facilities (id) on delete cascade,
  site_name text not null,
  address_line_1 text not null,
  address_line_2 text,
  postcode text,
  city text not null,
  state text not null,
  country_code text not null default 'MY' check (country_code = 'MY'),
  contact_phone text,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (id, facility_id)
);
create index if not exists locum_facility_sites_facility_idx
  on locum_facility_sites (facility_id, is_active);

create table if not exists locum_facility_memberships (
  id text primary key,
  facility_id text not null references locum_facilities (id) on delete cascade,
  user_id text not null references "user" ("id") on delete cascade,
  membership_role text not null
    check (membership_role in ('owner', 'manager', 'scheduler', 'finance', 'viewer')),
  membership_status text not null default 'pending'
    check (membership_status in ('pending', 'active', 'suspended', 'revoked')),
  invited_by text references "user" ("id") on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (facility_id, user_id)
);
create index if not exists locum_facility_memberships_user_idx
  on locum_facility_memberships (user_id, membership_status);
create index if not exists locum_facility_memberships_facility_idx
  on locum_facility_memberships (facility_id, membership_status);

create table if not exists locum_platform_admins (
  user_id text primary key references "user" ("id") on delete cascade,
  granted_by text references "user" ("id") on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists locum_doctor_availability (
  id text primary key,
  doctor_profile_id text not null references locum_doctor_profiles (id) on delete cascade,
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  availability_status text not null default 'available'
    check (availability_status in ('available', 'unavailable')),
  notes text,
  created_at timestamptz not null default now(),
  check (ends_at > starts_at)
);
create index if not exists locum_doctor_availability_doctor_idx
  on locum_doctor_availability (doctor_profile_id, starts_at, ends_at);

create table if not exists locum_shifts (
  id text primary key,
  facility_id text not null references locum_facilities (id) on delete restrict,
  site_id text not null,
  title text not null,
  description text,
  clinical_scope text not null default 'gp' check (clinical_scope = 'gp'),
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  timezone text not null default 'Asia/Kuala_Lumpur',
  rate_amount numeric(10,2) not null check (rate_amount > 0),
  rate_currency text not null default 'MYR' check (rate_currency = 'MYR'),
  rate_unit text not null check (rate_unit in ('hourly', 'per_shift', 'daily')),
  requirements text,
  status text not null default 'draft'
    check (status in ('draft', 'published', 'filled', 'cancelled', 'expired')),
  created_by text not null references "user" ("id") on delete restrict,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (ends_at > starts_at),
  unique (id, facility_id),
  foreign key (site_id, facility_id)
    references locum_facility_sites (id, facility_id) on delete restrict
);
create index if not exists locum_shifts_facility_status_idx
  on locum_shifts (facility_id, status, starts_at);
create index if not exists locum_shifts_search_idx
  on locum_shifts (status, starts_at, clinical_scope);

create table if not exists locum_shift_applications (
  id text primary key,
  shift_id text not null,
  doctor_profile_id text not null references locum_doctor_profiles (id) on delete restrict,
  message text,
  status text not null default 'submitted'
    check (status in ('submitted', 'shortlisted', 'accepted', 'declined', 'withdrawn')),
  applied_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (shift_id, doctor_profile_id),
  unique (id, shift_id, doctor_profile_id),
  foreign key (shift_id) references locum_shifts (id) on delete cascade
);
create index if not exists locum_shift_applications_doctor_idx
  on locum_shift_applications (doctor_profile_id, status, applied_at);
create index if not exists locum_shift_applications_shift_idx
  on locum_shift_applications (shift_id, status, applied_at);

create table if not exists locum_bookings (
  id text primary key,
  shift_id text not null,
  application_id text references locum_shift_applications (id) on delete set null,
  facility_id text not null,
  doctor_profile_id text not null references locum_doctor_profiles (id) on delete restrict,
  status text not null default 'pending_confirmation'
    check (status in ('pending_confirmation', 'confirmed', 'completed', 'cancelled', 'disputed')),
  agreed_rate_amount numeric(10,2) not null check (agreed_rate_amount > 0),
  agreed_rate_currency text not null default 'MYR' check (agreed_rate_currency = 'MYR'),
  agreed_rate_unit text not null check (agreed_rate_unit in ('hourly', 'per_shift', 'daily')),
  agreed_terms jsonb not null default '{}'::jsonb,
  confirmed_at timestamptz,
  completed_at timestamptz,
  cancelled_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  foreign key (shift_id, facility_id)
    references locum_shifts (id, facility_id) on delete restrict,
  foreign key (application_id, shift_id, doctor_profile_id)
    references locum_shift_applications (id, shift_id, doctor_profile_id) on delete set null
);
create unique index if not exists locum_bookings_one_active_assignment_idx
  on locum_bookings (shift_id)
  where status in ('pending_confirmation', 'confirmed', 'completed');
create index if not exists locum_bookings_doctor_idx
  on locum_bookings (doctor_profile_id, status, created_at);
create index if not exists locum_bookings_facility_idx
  on locum_bookings (facility_id, status, created_at);

create table if not exists locum_booking_events (
  id text primary key,
  booking_id text not null references locum_bookings (id) on delete cascade,
  actor_user_id text references "user" ("id") on delete set null,
  event_type text not null,
  from_status text,
  to_status text,
  note text,
  created_at timestamptz not null default now()
);
create index if not exists locum_booking_events_booking_idx
  on locum_booking_events (booking_id, created_at);

create table if not exists locum_verification_reviews (
  id text primary key,
  credential_id text references locum_doctor_credentials (id) on delete cascade,
  facility_id text references locum_facilities (id) on delete cascade,
  reviewer_user_id text not null references "user" ("id") on delete restrict,
  decision text not null check (decision in ('verified', 'rejected', 'needs_information', 'suspended')),
  notes text,
  created_at timestamptz not null default now(),
  check ((credential_id is not null)::integer + (facility_id is not null)::integer = 1)
);
create index if not exists locum_verification_reviews_credential_idx
  on locum_verification_reviews (credential_id, created_at);
create index if not exists locum_verification_reviews_facility_idx
  on locum_verification_reviews (facility_id, created_at);

create table if not exists locum_notifications (
  id text primary key,
  recipient_user_id text not null references "user" ("id") on delete cascade,
  channel text not null check (channel in ('whatsapp', 'email', 'sms', 'in_app')),
  template_key text not null,
  delivery_status text not null default 'queued'
    check (delivery_status in ('queued', 'sent', 'delivered', 'failed', 'read')),
  provider_message_reference text,
  related_booking_id text references locum_bookings (id) on delete set null,
  related_shift_id text references locum_shifts (id) on delete set null,
  sent_at timestamptz,
  created_at timestamptz not null default now()
);
create index if not exists locum_notifications_recipient_idx
  on locum_notifications (recipient_user_id, delivery_status, created_at);

create table if not exists locum_audit_events (
  id text primary key,
  actor_user_id text references "user" ("id") on delete set null,
  action text not null,
  target_type text not null,
  target_id text not null,
  facility_id text references locum_facilities (id) on delete set null,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);
create index if not exists locum_audit_events_target_idx
  on locum_audit_events (target_type, target_id, created_at);
create index if not exists locum_audit_events_actor_idx
  on locum_audit_events (actor_user_id, created_at);
