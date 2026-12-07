import { createServerFn } from "@tanstack/react-start";
import { getSql } from "@/lib/db";
import { authMiddleware } from "@/lib/auth/middleware";

export type LocumDoctorProfile = {
  id: string;
  display_name: string;
  professional_bio: string | null;
  years_experience: number | null;
  verification_status: string;
  profile_visibility: string;
  mmc_reference: string | null;
  apc_expiry: string | null;
};

export type LocumFacilitySummary = {
  id: string;
  legal_name: string;
  display_name: string;
  facility_type: "clinic" | "private_hospital";
  verification_status: string;
  membership_role: string;
  membership_status: string;
  site_id: string | null;
  site_name: string | null;
  address_line_1: string | null;
  postcode: string | null;
  city: string | null;
  state: string | null;
};

export type LocumOnboarding = {
  doctor: LocumDoctorProfile | null;
  facilities: LocumFacilitySummary[];
};

function clean(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function makeId(): string {
  return crypto.randomUUID();
}

export const getLocumOnboarding = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }): Promise<LocumOnboarding> => {
    const sql = await getSql();
    const doctors = await sql.query<LocumDoctorProfile>(`
      select
        p.id, p.display_name, p.professional_bio, p.years_experience,
        p.verification_status, p.profile_visibility,
        mmc.registration_reference as mmc_reference,
        apc.expires_on::text as apc_expiry
      from locum_doctor_profiles p
      left join locum_doctor_credentials mmc
        on mmc.doctor_profile_id = p.id and mmc.credential_type = 'mmc_registration'
      left join locum_doctor_credentials apc
        on apc.doctor_profile_id = p.id and apc.credential_type = 'annual_practising_certificate'
      where p.user_id = $1
      limit 1
    `, [context.userId]);
    const facilities = await sql.query<LocumFacilitySummary>(`
      select
        f.id, f.legal_name, f.display_name, f.facility_type, f.verification_status,
        m.membership_role, m.membership_status,
        s.id as site_id, s.site_name, s.address_line_1, s.postcode, s.city, s.state
      from locum_facility_memberships m
      join locum_facilities f on f.id = m.facility_id
      left join locum_facility_sites s on s.facility_id = f.id and s.is_active = true
      where m.user_id = $1 and m.membership_status = 'active'
      order by f.created_at desc, s.created_at asc
    `, [context.userId]);
    return { doctor: doctors[0] ?? null, facilities };
  });

export const saveLocumDoctorProfile = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: {
    displayName: string;
    professionalBio?: string;
    yearsExperience?: number | null;
    mmcReference: string;
    apcExpiry: string;
  }) => input)
  .handler(async ({ context, data }) => {
    const displayName = clean(data.displayName, 100);
    const professionalBio = clean(data.professionalBio, 1200);
    const mmcReference = clean(data.mmcReference, 80);
    const apcExpiry = clean(data.apcExpiry, 10);
    const years = data.yearsExperience;
    if (displayName.length < 2) throw new Error("Enter your professional display name.");
    if (!mmcReference) throw new Error("Enter your MMC registration reference.");
    const apcDate = new Date(\`\${apcExpiry}T00:00:00.000Z\`);
    if (
      !/^\d{4}-\d{2}-\d{2}$/.test(apcExpiry) ||
      Number.isNaN(apcDate.getTime()) ||
      apcDate.toISOString().slice(0, 10) !== apcExpiry
    ) {
      throw new Error("Enter a valid APC expiry date.");
    }
    if (years != null && (!Number.isInteger(years) || years < 0 || years > 60)) {
      throw new Error("Years of experience must be between 0 and 60.");
    }

    const sql = await getSql();
    const profileId = makeId();
    const mmcId = `locum-mmc-${context.userId}`;
    const apcId = `locum-apc-${context.userId}`;
    await sql.query(`
      with profile as (
        insert into locum_doctor_profiles
          (id, user_id, display_name, professional_bio, years_experience, clinical_scope)
        values ($1, $2, $3, $4, $5, 'gp')
        on conflict (user_id) do update set
          display_name = excluded.display_name,
          professional_bio = excluded.professional_bio,
          years_experience = excluded.years_experience,
          updated_at = now()
        returning id
      ), mmc as (
        insert into locum_doctor_credentials
          (id, doctor_profile_id, credential_type, issuing_authority, registration_reference)
        select $6, id, 'mmc_registration', 'Malaysian Medical Council', $7 from profile
        on conflict (id) do update set
          registration_reference = excluded.registration_reference,
          verification_status = case
            when locum_doctor_credentials.registration_reference is distinct from excluded.registration_reference
            then 'pending' else locum_doctor_credentials.verification_status end,
          updated_at = now()
        returning id
      ), apc as (
        insert into locum_doctor_credentials
          (id, doctor_profile_id, credential_type, issuing_authority, expires_on)
        select $8, id, 'annual_practising_certificate', 'Malaysian Medical Council', $9::date from profile
        on conflict (id) do update set
          expires_on = excluded.expires_on,
          verification_status = case
            when locum_doctor_credentials.expires_on is distinct from excluded.expires_on
            then 'pending' else locum_doctor_credentials.verification_status end,
          updated_at = now()
        returning id
      )
      select id from profile
    `, [profileId, context.userId, displayName, professionalBio || null, years ?? null, mmcId, mmcReference, apcId, apcExpiry]);
    await sql`
      insert into locum_audit_events (id, actor_user_id, action, target_type, target_id, metadata)
      select ${makeId()}, ${context.userId}, 'doctor_profile_saved', 'doctor_profile', id,
        jsonb_build_object('scope', 'gp')
      from locum_doctor_profiles where user_id = ${context.userId}
    `;
    return { ok: true };
  });

export const registerLocumFacility = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: {
    legalName: string;
    displayName: string;
    facilityType: "clinic" | "private_hospital";
    siteName: string;
    addressLine1: string;
    postcode?: string;
    city: string;
    state: string;
    contactPhone?: string;
    registrationReference?: string;
  }) => input)
  .handler(async ({ context, data }) => {
    const legalName = clean(data.legalName, 160);
    const displayName = clean(data.displayName, 120);
    const siteName = clean(data.siteName, 120);
    const addressLine1 = clean(data.addressLine1, 180);
    const postcode = clean(data.postcode, 12);
    const city = clean(data.city, 100);
    const state = clean(data.state, 80);
    const contactPhone = clean(data.contactPhone, 32);
    const registrationReference = clean(data.registrationReference, 80);
    if (legalName.length < 2 || displayName.length < 2 || siteName.length < 2) {
      throw new Error("Complete the facility and site names.");
    }
    if (!addressLine1 || !city || !state) throw new Error("Complete the site address.");
    if (data.facilityType !== "clinic" && data.facilityType !== "private_hospital") {
      throw new Error("Choose a clinic or private hospital.");
    }

    const facilityId = makeId();
    const siteId = makeId();
    const membershipId = makeId();
    const auditId = makeId();
    const sql = await getSql();
    const rows = await sql.query<{ id: string; site_id: string }>(`
      with facility as (
        insert into locum_facilities
          (id, legal_name, display_name, facility_type, registration_reference, created_by)
        values ($1, $2, $3, $4, $5, $6)
        returning id
      ), site as (
        insert into locum_facility_sites
          (id, facility_id, site_name, address_line_1, postcode, city, state, contact_phone)
        select $7, id, $8, $9, $10, $11, $12, $13 from facility
        returning id, facility_id
      ), membership as (
        insert into locum_facility_memberships
          (id, facility_id, user_id, membership_role, membership_status)
        select $14, id, $6, 'owner', 'active' from facility
        returning facility_id
      ), audit as (
        insert into locum_audit_events
          (id, actor_user_id, action, target_type, target_id, facility_id)
        select $15, $6, 'facility_registered', 'facility', facility.id, facility.id
        from facility join membership on membership.facility_id = facility.id
        returning id
      )
      select facility.id, site.id as site_id
      from facility join site on site.facility_id = facility.id
    `, [
      facilityId, legalName, displayName, data.facilityType, registrationReference || null,
      context.userId, siteId, siteName, addressLine1, postcode || null, city, state,
      contactPhone || null, membershipId, auditId,
    ]);
    if (!rows[0]) throw new Error("Facility registration could not be completed.");
    return { ok: true, facilityId: rows[0].id, siteId: rows[0].site_id };
  });
