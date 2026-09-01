create table if not exists profiles (
  user_id text primary key,
  full_name text,
  role text not null default 'patient',
  preferred_language text not null default 'en',
  ic_number text,
  phone text,
  date_of_birth text,
  gender text,
  allergies text,
  medications text,
  created_at timestamptz not null default now()
);

create table if not exists doctor_availability (
  id text primary key,
  doctor_id text not null,
  day_of_week integer not null,
  start_time text not null,
  end_time text not null
);
create index if not exists doctor_availability_doctor_idx on doctor_availability (doctor_id);

create table if not exists appointments (
  id text primary key,
  doctor_id text not null,
  patient_id text not null,
  scheduled_at timestamptz not null,
  duration_minutes integer not null default 30,
  status text not null default 'pending',
  reason text,
  history text,
  meeting_link text,
  clinical_justification text,
  consultation_notes text,
  prescription text,
  referral_notes text,
  consent_given boolean not null default false,
  identity_confirmed boolean not null default false,
  mode text not null default 'video',
  created_at timestamptz not null default now()
);
create index if not exists appointments_doctor_idx on appointments (doctor_id);
create index if not exists appointments_patient_idx on appointments (patient_id);
create index if not exists appointments_sched_idx on appointments (scheduled_at);

create table if not exists shared_files (
  id text primary key,
  appointment_id text not null,
  uploaded_by text not null,
  file_name text not null,
  file_type text,
  file_size integer,
  content text,
  created_at timestamptz not null default now()
);
create index if not exists shared_files_appt_idx on shared_files (appointment_id);

create table if not exists saved_articles (
  id text primary key,
  user_id text not null,
  pubmed_id text not null,
  title text not null,
  authors text,
  source text,
  pubdate text,
  note text,
  created_at timestamptz not null default now()
);
create index if not exists saved_articles_user_idx on saved_articles (user_id);

create table if not exists issued_documents (
  id text primary key,
  doctor_id text not null,
  patient_name text not null,
  doc_type text not null,
  payload text not null,
  created_at timestamptz not null default now()
);
create index if not exists issued_documents_doctor_idx on issued_documents (doctor_id);
