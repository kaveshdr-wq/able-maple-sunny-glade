-- STAGED ONLY: do not apply to the shared/live Supabase project.
-- Apply only to a separately provisioned development project after review.
-- Better Auth remains the identity provider. Browser clients never receive the
-- service-role key; all Storage access must pass through authenticated server
-- functions that verify appointment participation in the app database.

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'jalurmd-consultation-files',
  'jalurmd-consultation-files',
  false,
  10485760,
  array[
    'application/pdf',
    'image/jpeg',
    'image/png',
    'image/webp',
    'text/plain'
  ]
)
on conflict (id) do update
set public = false,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

-- Intentionally no anon/authenticated object policies:
-- Better Auth users do not have Supabase Auth JWTs, so auth.uid() cannot
-- reliably identify them. Server-side Storage calls use the secret key only
-- after the application verifies the Better Auth session and appointment
-- participant relationship. Never expose that key to the browser.
