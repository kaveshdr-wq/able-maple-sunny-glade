import { createServerFn } from "@tanstack/react-start";
import { getSql } from "@/lib/db";
import { authMiddleware } from "@/lib/auth/middleware";
import { DOCTOR } from "@/lib/clinic";
import { expandMalayQuery } from "@/lib/clinic";

export type Profile = {
  user_id: string;
  full_name: string | null;
  role: "patient" | "doctor";
  preferred_language: string;
  ic_number: string | null;
  phone: string | null;
  date_of_birth: string | null;
  gender: string | null;
  allergies: string | null;
  medications: string | null;
  created_at: string;
};

export type Appointment = {
  id: string;
  doctor_id: string;
  patient_id: string;
  scheduled_at: string;
  duration_minutes: number;
  status: string;
  reason: string | null;
  history: string | null;
  meeting_link: string | null;
  clinical_justification: string | null;
  consultation_notes: string | null;
  prescription: string | null;
  referral_notes: string | null;
  consent_given: boolean;
  identity_confirmed: boolean;
  mode: string;
  created_at: string;
  other_name: string | null;
  files: SharedFile[];
};

export type SharedFile = {
  id: string;
  appointment_id: string;
  uploaded_by: string;
  file_name: string;
  file_type: string | null;
  file_size: number | null;
  content: string | null;
  created_at: string;
};

export type Slot = { iso: string; label: string; day: string };

function id() {
  return crypto.randomUUID();
}

async function doctorRow() {
  const sql = await getSql();
  const rows = await sql<Profile>`select * from profiles where role = 'doctor' limit 1`;
  return rows[0] ?? null;
}

async function ensureProfile(userId: string, name?: string | null, lang?: string) {
  const sql = await getSql();
  const existing = await sql<Profile>`select * from profiles where user_id = ${userId} limit 1`;
  if (existing[0]) return existing[0];
  await sql`
    insert into profiles (user_id, full_name, role, preferred_language)
    values (${userId}, ${name ?? null}, 'patient', ${lang === "ms" ? "ms" : "en"})
  `;
  const created = await sql<Profile>`select * from profiles where user_id = ${userId} limit 1`;
  return created[0];
}

export const getClinicHours = createServerFn({ method: "GET" }).handler(async () => {
  const sql = await getSql();
  const rows = await sql<{ day_of_week: number; start_time: string; end_time: string }>`
    select day_of_week, start_time, end_time
    from doctor_availability
    order by day_of_week, start_time
  `;
  return rows;
});

export const searchPubmed = createServerFn({ method: "POST" })
  .validator((query: string) => query.trim())
  .handler(async ({ data: query }) => {
    if (!query) return { query, expanded: query, results: [] as PubMedHit[] };
    const expanded = expandMalayQuery(query);
    const term = expanded || query;
    const searchUrl = `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi?db=pubmed&term=${encodeURIComponent(term)}&retmax=8&retmode=json`;
    const searchRes = await fetch(searchUrl);
    if (!searchRes.ok) throw new Error("PubMed search failed");
    const searchData = (await searchRes.json()) as {
      esearchresult?: { idlist?: string[] };
    };
    const ids = searchData.esearchresult?.idlist ?? [];
    if (!ids.length) return { query, expanded: term, results: [] as PubMedHit[] };
    const summaryUrl = `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esummary.fcgi?db=pubmed&id=${ids.join(",")}&retmode=json`;
    const summaryRes = await fetch(summaryUrl);
    const summaryData = (await summaryRes.json()) as {
      result: Record<string, { title?: string; authors?: { name: string }[]; source?: string; pubdate?: string }>;
    };
    const results: PubMedHit[] = ids.map((pid) => {
      const item = summaryData.result[pid] ?? {};
      const authors = (item.authors ?? []).slice(0, 3).map((a) => a.name);
      return {
        id: pid,
        title: item.title ?? "Untitled",
        authors: authors.join(", ") + ((item.authors?.length ?? 0) > 3 ? " et al." : ""),
        source: item.source ?? "",
        pubdate: item.pubdate ?? "",
      };
    });
    return { query, expanded: term, results };
  });

export type PubMedHit = {
  id: string;
  title: string;
  authors: string;
  source: string;
  pubdate: string;
};

export const getMe = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const profile = await ensureProfile(context.userId);
    const doctor = await doctorRow();
    return { profile, doctor, isDoctor: profile.role === "doctor" };
  });

export const claimClinician = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const sql = await getSql();
    const existing = await doctorRow();
    if (existing && existing.user_id !== context.userId) {
      throw new Error("The practice desk is already claimed.");
    }
    await ensureProfile(context.userId, DOCTOR.fullName);
    await sql`update profiles set role = 'doctor', full_name = ${DOCTOR.fullName} where user_id = ${context.userId}`;
    const hours = await sql<{ n: number }>`select count(*)::int as n from doctor_availability where doctor_id = ${context.userId}`;
    if (!hours[0]?.n) {
      const defaults = [
        [1, "09:00", "17:00"],
        [2, "09:00", "17:00"],
        [3, "09:00", "17:00"],
        [4, "09:00", "17:00"],
        [5, "09:00", "13:00"],
        [6, "09:00", "13:00"],
      ] as const;
      for (const [day, start, end] of defaults) {
        await sql`
          insert into doctor_availability (id, doctor_id, day_of_week, start_time, end_time)
          values (${id()}, ${context.userId}, ${day}, ${start}, ${end})
        `;
      }
    }
    const profile = await ensureProfile(context.userId);
    return { profile: { ...profile, role: "doctor" as const } };
  });

export const updateProfile = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator(
    (input: {
      full_name?: string;
      preferred_language?: string;
      ic_number?: string;
      phone?: string;
      date_of_birth?: string;
      gender?: string;
      allergies?: string;
      medications?: string;
    }) => input,
  )
  .handler(async ({ context, data }) => {
    await ensureProfile(context.userId, data.full_name);
    const sql = await getSql();
    await sql`
      update profiles set
        full_name = ${data.full_name ?? null},
        preferred_language = ${data.preferred_language === "ms" ? "ms" : "en"},
        ic_number = ${data.ic_number ?? null},
        phone = ${data.phone ?? null},
        date_of_birth = ${data.date_of_birth ?? null},
        gender = ${data.gender ?? null},
        allergies = ${data.allergies ?? null},
        medications = ${data.medications ?? null}
      where user_id = ${context.userId}
    `;
    const rows = await sql<Profile>`select * from profiles where user_id = ${context.userId}`;
    return rows[0];
  });

export const getStats = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const sql = await getSql();
    const me = await ensureProfile(context.userId);
    const visits = await sql<{ n: number }>`
      select count(*)::int as n from appointments
      where doctor_id = ${context.userId} or patient_id = ${context.userId}
    `;
    let patients = 0;
    let pending = 0;
    let hours = 0;
    if (me.role === "doctor") {
      const p = await sql<{ n: number }>`
        select count(distinct patient_id)::int as n from appointments where doctor_id = ${context.userId}
      `;
      patients = p[0]?.n ?? 0;
      const pend = await sql<{ n: number }>`
        select count(*)::int as n from appointments where doctor_id = ${context.userId} and status = 'pending'
      `;
      pending = pend[0]?.n ?? 0;
      const h = await sql<{ n: number }>`
        select count(*)::int as n from doctor_availability where doctor_id = ${context.userId}
      `;
      hours = h[0]?.n ?? 0;
    }
    return { visits: visits[0]?.n ?? 0, patients, pending, hours };
  });

export const listAppointments = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const sql = await getSql();
    const me = await ensureProfile(context.userId);
    const rows = await sql<Appointment & { other_name: string | null }>`
      select a.*,
        case when ${me.role} = 'doctor' then p.full_name else d.full_name end as other_name
      from appointments a
      left join profiles p on p.user_id = a.patient_id
      left join profiles d on d.user_id = a.doctor_id
      where a.doctor_id = ${context.userId} or a.patient_id = ${context.userId}
      order by a.scheduled_at desc
    `;
    const files = await sql<SharedFile>`
      select f.* from shared_files f
      join appointments a on a.id = f.appointment_id
      where a.doctor_id = ${context.userId} or a.patient_id = ${context.userId}
    `;
    const byAppt = new Map<string, SharedFile[]>();
    for (const f of files) {
      const list = byAppt.get(f.appointment_id) ?? [];
      list.push({ ...f, content: null });
      byAppt.set(f.appointment_id, list);
    }
    return rows.map((r) => ({ ...r, files: byAppt.get(r.id) ?? [] }));
  });

export const listOpenSlots = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async () => {
    const doctor = await doctorRow();
    if (!doctor) return { doctor: null as Profile | null, slots: [] as Slot[] };
    const sql = await getSql();
    const hours = await sql<{ day_of_week: number; start_time: string; end_time: string }>`
      select day_of_week, start_time, end_time from doctor_availability where doctor_id = ${doctor.user_id}
    `;
    const taken = await sql<{ scheduled_at: string }>`
      select scheduled_at from appointments
      where doctor_id = ${doctor.user_id} and status in ('pending','confirmed')
    `;
    const takenSet = new Set(taken.map((t) => new Date(t.scheduled_at).getTime()));
    const slots: Slot[] = [];
    const now = Date.now() + 30 * 60 * 1000;
    for (let i = 0; i < 14; i++) {
      const day = new Date();
      day.setTime(day.getTime() + i * 86400000);
      const ymd = new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Kuala_Lumpur",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
      }).format(day);
      const dow = new Date(`${ymd}T12:00:00+08:00`).getDay();
      const windows = hours.filter((h) => h.day_of_week === dow);
      for (const w of windows) {
        const [sh, sm] = w.start_time.split(":").map(Number);
        const [eh, em] = w.end_time.split(":").map(Number);
        let mins = sh * 60 + sm;
        const end = eh * 60 + em;
        while (mins + 30 <= end) {
          const hh = String(Math.floor(mins / 60)).padStart(2, "0");
          const mm = String(mins % 60).padStart(2, "0");
          const isoDate = new Date(`${ymd}T${hh}:${mm}:00+08:00`);
          if (isoDate.getTime() > now && !takenSet.has(isoDate.getTime())) {
            slots.push({
              iso: isoDate.toISOString(),
              label: `${hh}:${mm}`,
              day: ymd,
            });
          }
          mins += 30;
        }
      }
    }
    return { doctor, slots: slots.slice(0, 80) };
  });

export const bookAppointment = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { scheduledAt: string; reason: string; history: string; consent: boolean }) => input)
  .handler(async ({ context, data }) => {
    if (!data.consent) throw new Error("Consent is required.");
    if (!data.scheduledAt) throw new Error("Please pick a slot.");
    const doctor = await doctorRow();
    if (!doctor) throw new Error("The clinician desk is not set up yet.");
    if (doctor.user_id === context.userId) throw new Error("The clinician cannot book as a patient.");
    const when = new Date(data.scheduledAt);
    if (Number.isNaN(when.getTime()) || when.getTime() < Date.now()) throw new Error("That slot is no longer valid.");
    const sql = await getSql();
    const clash = await sql<{ n: number }>`
      select count(*)::int as n from appointments
      where doctor_id = ${doctor.user_id}
        and scheduled_at = ${when.toISOString()}
        and status in ('pending','confirmed')
    `;
    if (clash[0]?.n) throw new Error("That slot was just taken.");
    await ensureProfile(context.userId);
    const apptId = id();
    await sql`
      insert into appointments (
        id, doctor_id, patient_id, scheduled_at, duration_minutes, status, reason, history,
        consent_given, identity_confirmed, mode
      ) values (
        ${apptId}, ${doctor.user_id}, ${context.userId}, ${when.toISOString()}, 30, 'pending',
        ${data.reason || "General consultation"}, ${data.history || null}, true, true, 'video'
      )
    `;
    return { id: apptId };
  });

export const setAppointmentStatus = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { id: string; status: "confirmed" | "cancelled" | "completed" }) => input)
  .handler(async ({ context, data }) => {
    const sql = await getSql();
    const me = await ensureProfile(context.userId);
    const rows = await sql<Appointment>`select * from appointments where id = ${data.id} limit 1`;
    const appt = rows[0];
    if (!appt) throw new Error("Visit not found.");
    if (me.role === "doctor") {
      if (appt.doctor_id !== context.userId) throw new Error("Unauthorized");
    } else {
      if (appt.patient_id !== context.userId) throw new Error("Unauthorized");
      if (data.status !== "cancelled" || appt.status !== "pending") {
        throw new Error("Patients can only cancel a pending request.");
      }
    }
    const meeting = data.status === "confirmed" ? DOCTOR.meetingLink : appt.meeting_link;
    await sql`
      update appointments set status = ${data.status}, meeting_link = ${meeting ?? null}
      where id = ${data.id}
    `;
    return { ok: true };
  });

export const deleteAppointment = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((id: string) => id)
  .handler(async ({ context, data: apptId }) => {
    const sql = await getSql();
    const me = await ensureProfile(context.userId);
    const rows = await sql<Appointment>`select * from appointments where id = ${apptId} limit 1`;
    const appt = rows[0];
    if (!appt) return { ok: true };
    const allowed =
      (me.role === "doctor" && appt.doctor_id === context.userId) ||
      (appt.patient_id === context.userId && appt.status === "pending");
    if (!allowed) throw new Error("Unauthorized");
    await sql`delete from shared_files where appointment_id = ${apptId}`;
    await sql`delete from appointments where id = ${apptId}`;
    return { ok: true };
  });

export const saveNotes = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator(
    (input: {
      id: string;
      clinical_justification: string;
      consultation_notes: string;
      prescription: string;
      referral_notes: string;
      consent_given: boolean;
      identity_confirmed: boolean;
    }) => input,
  )
  .handler(async ({ context, data }) => {
    const sql = await getSql();
    const me = await ensureProfile(context.userId);
    if (me.role !== "doctor") throw new Error("Only the clinician can write notes.");
    await sql`
      update appointments set
        clinical_justification = ${data.clinical_justification || null},
        consultation_notes = ${data.consultation_notes || null},
        prescription = ${data.prescription || null},
        referral_notes = ${data.referral_notes || null},
        consent_given = ${data.consent_given},
        identity_confirmed = ${data.identity_confirmed}
      where id = ${data.id} and doctor_id = ${context.userId}
    `;
    return { ok: true };
  });

export const listPatients = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const me = await ensureProfile(context.userId);
    if (me.role !== "doctor") throw new Error("Only the clinician can view patients.");
    const sql = await getSql();
    return sql<{ user_id: string; full_name: string | null; created_at: string; visits: number }>`
      select p.user_id, p.full_name, min(p.created_at) as created_at, count(a.id)::int as visits
      from appointments a
      join profiles p on p.user_id = a.patient_id
      where a.doctor_id = ${context.userId}
      group by p.user_id, p.full_name
      order by min(p.created_at) desc
    `;
  });

export const listAvailability = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const me = await ensureProfile(context.userId);
    if (me.role !== "doctor") throw new Error("Only the clinician can set hours.");
    const sql = await getSql();
    return sql<{ id: string; day_of_week: number; start_time: string; end_time: string }>`
      select id, day_of_week, start_time, end_time
      from doctor_availability where doctor_id = ${context.userId}
      order by day_of_week, start_time
    `;
  });

export const addAvailability = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { day: number; start: string; end: string }) => input)
  .handler(async ({ context, data }) => {
    const me = await ensureProfile(context.userId);
    if (me.role !== "doctor") throw new Error("Only the clinician can set hours.");
    if (!data.start || !data.end) throw new Error("Set start and end times.");
    const sql = await getSql();
    await sql`
      insert into doctor_availability (id, doctor_id, day_of_week, start_time, end_time)
      values (${id()}, ${context.userId}, ${data.day}, ${data.start}, ${data.end})
    `;
    return { ok: true };
  });

export const removeAvailability = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((slotId: string) => slotId)
  .handler(async ({ context, data: slotId }) => {
    const sql = await getSql();
    await sql`delete from doctor_availability where id = ${slotId} and doctor_id = ${context.userId}`;
    return { ok: true };
  });

const MAX_CONSULTATION_FILE_BYTES = 700_000;
const ALLOWED_CONSULTATION_MIME_TYPES = new Set([
  "application/pdf",
  "image/jpeg",
  "image/png",
  "image/webp",
  "text/plain",
]);

function validateConsultationFile(input: { fileName: string; fileType: string; content: string }) {
  if (typeof input.content !== "string" || input.content.length > 950_000) {
    throw new Error("File is too large (keep under 700 KB).");
  }
  const match = /^data:(application\/pdf|image\/jpeg|image\/png|image\/webp|text\/plain);base64,([A-Za-z0-9+/]+={0,2})$/.exec(input.content);
  if (!match || match[1] !== input.fileType || !ALLOWED_CONSULTATION_MIME_TYPES.has(match[1])) {
    throw new Error("Unsupported or invalid file format.");
  }
  const bytes = Buffer.from(match[2], "base64");
  if (bytes.length > MAX_CONSULTATION_FILE_BYTES || bytes.toString("base64") !== match[2]) {
    throw new Error("File is too large or malformed (maximum 700 KB).");
  }

  const isPdf = match[1] === "application/pdf" && bytes.subarray(0, 5).toString("ascii") === "%PDF-";
  const isJpeg = match[1] === "image/jpeg" && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  const isPng = match[1] === "image/png" && bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
  const isWebp = match[1] === "image/webp" && bytes.subarray(0, 4).toString("ascii") === "RIFF" && bytes.subarray(8, 12).toString("ascii") === "WEBP";
  const isText = match[1] === "text/plain" && !bytes.includes(0);
  if (!(isPdf || isJpeg || isPng || isWebp || isText)) {
    throw new Error("The file contents do not match the selected file type.");
  }

  const fileName = input.fileName
    .replace(/\//g, "_")
    .replace(/\\/g, "_")
    .replace(/[\u0000-\u001f\u007f]/g, "")
    .trim()
    .slice(0, 180);
  if (!fileName) throw new Error("Please provide a valid file name.");
  return { fileName, fileType: match[1], fileSize: bytes.length };
}

export const uploadFile = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { appointmentId: string; fileName: string; fileType: string; content: string }) => input)
  .handler(async ({ context, data }) => {
    const validated = validateConsultationFile(data);
    const sql = await getSql();
    const rows = await sql<Appointment>`select * from appointments where id = ${data.appointmentId} limit 1`;
    const appt = rows[0];
    if (!appt) throw new Error("Visit not found.");
    if (appt.doctor_id !== context.userId && appt.patient_id !== context.userId) {
      throw new Error("Unauthorized");
    }
    await sql`
      insert into shared_files (id, appointment_id, uploaded_by, file_name, file_type, file_size, content)
      values (${id()}, ${data.appointmentId}, ${context.userId}, ${validated.fileName}, ${validated.fileType}, ${validated.fileSize}, ${data.content})
    `;
    return { ok: true };
  });

export const getFile = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((fileId: string) => fileId)
  .handler(async ({ context, data: fileId }) => {
    const sql = await getSql();
    const rows = await sql<SharedFile & { doctor_id: string; patient_id: string }>`
      select f.*, a.doctor_id, a.patient_id
      from shared_files f
      join appointments a on a.id = f.appointment_id
      where f.id = ${fileId}
      limit 1
    `;
    const file = rows[0];
    if (!file) throw new Error("File not found.");
    if (file.doctor_id !== context.userId && file.patient_id !== context.userId) {
      throw new Error("Unauthorized");
    }
    return { fileName: file.file_name, fileType: file.file_type, content: file.content };
  });

export const deleteFile = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((fileId: string) => fileId)
  .handler(async ({ context, data: fileId }) => {
    const sql = await getSql();
    const me = await ensureProfile(context.userId);
    if (me.role !== "doctor") throw new Error("Only the clinician can delete files.");
    await sql`
      delete from shared_files
      where id = ${fileId}
        and appointment_id in (select id from appointments where doctor_id = ${context.userId})
    `;
    return { ok: true };
  });

export const listLibrary = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const sql = await getSql();
    return sql<{
      id: string;
      pubmed_id: string;
      title: string;
      authors: string | null;
      source: string | null;
      pubdate: string | null;
      note: string | null;
      created_at: string;
    }>`
      select * from saved_articles where user_id = ${context.userId} order by created_at desc
    `;
  });

export const saveArticle = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: PubMedHit) => input)
  .handler(async ({ context, data }) => {
    const sql = await getSql();
    const existing = await sql<{ n: number }>`
      select count(*)::int as n from saved_articles where user_id = ${context.userId} and pubmed_id = ${data.id}
    `;
    if (existing[0]?.n) return { ok: true, already: true };
    await sql`
      insert into saved_articles (id, user_id, pubmed_id, title, authors, source, pubdate, note)
      values (${id()}, ${context.userId}, ${data.id}, ${data.title}, ${data.authors}, ${data.source}, ${data.pubdate}, '')
    `;
    return { ok: true, already: false };
  });

export const updateArticleNote = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { id: string; note: string }) => input)
  .handler(async ({ context, data }) => {
    const sql = await getSql();
    await sql`update saved_articles set note = ${data.note} where id = ${data.id} and user_id = ${context.userId}`;
    return { ok: true };
  });

export const deleteArticle = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((articleId: string) => articleId)
  .handler(async ({ context, data: articleId }) => {
    const sql = await getSql();
    await sql`delete from saved_articles where id = ${articleId} and user_id = ${context.userId}`;
    return { ok: true };
  });

export const recordDocument = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { docType: string; patientName: string; payload: string }) => input)
  .handler(async ({ context, data }) => {
    const me = await ensureProfile(context.userId);
    if (me.role !== "doctor") throw new Error("Only the clinician can issue documents.");
    const sql = await getSql();
    await sql`
      insert into issued_documents (id, doctor_id, patient_name, doc_type, payload)
      values (${id()}, ${context.userId}, ${data.patientName}, ${data.docType}, ${data.payload})
    `;
    return { ok: true };
  });
