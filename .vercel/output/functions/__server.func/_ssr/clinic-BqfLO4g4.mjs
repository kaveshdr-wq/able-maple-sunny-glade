import { i as TSS_SERVER_FUNCTION, r as createServerFn } from "./ssr.mjs";
import { r as getSql } from "./db-CiJoyJzR.mjs";
import { a as authMiddleware, n as DOCTOR, o as expandMalayQuery } from "./clinic-WDVtwV7J.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/clinic-BqfLO4g4.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
function id() {
	return crypto.randomUUID();
}
async function doctorRow() {
	return (await (await getSql())`select * from profiles where role = 'doctor' limit 1`)[0] ?? null;
}
async function ensureProfile(userId, name, lang) {
	const sql = await getSql();
	const existing = await sql`select * from profiles where user_id = ${userId} limit 1`;
	if (existing[0]) return existing[0];
	await sql`
    insert into profiles (user_id, full_name, role, preferred_language)
    values (${userId}, ${name ?? null}, 'patient', ${lang === "ms" ? "ms" : "en"})
  `;
	return (await sql`select * from profiles where user_id = ${userId} limit 1`)[0];
}
var getClinicHours_createServerFn_handler = createServerRpc({
	id: "6b29faee22cb99840b37b7b0e6d5a753881100a673c85f89e380dfe7ba075b9f",
	name: "getClinicHours",
	filename: "src/lib/server/clinic.ts"
}, (opts) => getClinicHours.__executeServer(opts));
var getClinicHours = createServerFn({ method: "GET" }).handler(getClinicHours_createServerFn_handler, async () => {
	return await (await getSql())`
    select day_of_week, start_time, end_time
    from doctor_availability
    order by day_of_week, start_time
  `;
});
var searchPubmed_createServerFn_handler = createServerRpc({
	id: "4f4ecdaf421a1728d16ac25ba1737b8f3077a482549208c3a18ec4631a57e5ef",
	name: "searchPubmed",
	filename: "src/lib/server/clinic.ts"
}, (opts) => searchPubmed.__executeServer(opts));
var searchPubmed = createServerFn({ method: "POST" }).validator((query) => query.trim()).handler(searchPubmed_createServerFn_handler, async ({ data: query }) => {
	if (!query) return {
		query,
		expanded: query,
		results: []
	};
	const term = expandMalayQuery(query) || query;
	const searchUrl = `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi?db=pubmed&term=${encodeURIComponent(term)}&retmax=8&retmode=json`;
	const searchRes = await fetch(searchUrl);
	if (!searchRes.ok) throw new Error("PubMed search failed");
	const ids = (await searchRes.json()).esearchresult?.idlist ?? [];
	if (!ids.length) return {
		query,
		expanded: term,
		results: []
	};
	const summaryUrl = `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esummary.fcgi?db=pubmed&id=${ids.join(",")}&retmode=json`;
	const summaryData = await (await fetch(summaryUrl)).json();
	return {
		query,
		expanded: term,
		results: ids.map((pid) => {
			const item = summaryData.result[pid] ?? {};
			const authors = (item.authors ?? []).slice(0, 3).map((a) => a.name);
			return {
				id: pid,
				title: item.title ?? "Untitled",
				authors: authors.join(", ") + ((item.authors?.length ?? 0) > 3 ? " et al." : ""),
				source: item.source ?? "",
				pubdate: item.pubdate ?? ""
			};
		})
	};
});
var getMe_createServerFn_handler = createServerRpc({
	id: "838372842553dd9836b99bbae7abd53096d5a2d7e3c4b583b484eebd3f5587fe",
	name: "getMe",
	filename: "src/lib/server/clinic.ts"
}, (opts) => getMe.__executeServer(opts));
var getMe = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(getMe_createServerFn_handler, async ({ context }) => {
	const profile = await ensureProfile(context.userId);
	return {
		profile,
		doctor: await doctorRow(),
		isDoctor: profile.role === "doctor"
	};
});
var claimClinician_createServerFn_handler = createServerRpc({
	id: "da843bc079a40b0cf9b6f60d5aed527b3d9050a727ce86c76bcf1a1ca559f1ff",
	name: "claimClinician",
	filename: "src/lib/server/clinic.ts"
}, (opts) => claimClinician.__executeServer(opts));
var claimClinician = createServerFn({ method: "POST" }).middleware([authMiddleware]).handler(claimClinician_createServerFn_handler, async ({ context }) => {
	const sql = await getSql();
	const existing = await doctorRow();
	if (existing && existing.user_id !== context.userId) throw new Error("The practice desk is already claimed.");
	await ensureProfile(context.userId, DOCTOR.fullName);
	await sql`update profiles set role = 'doctor', full_name = ${DOCTOR.fullName} where user_id = ${context.userId}`;
	if (!(await sql`select count(*)::int as n from doctor_availability where doctor_id = ${context.userId}`)[0]?.n) for (const [day, start, end] of [
		[
			1,
			"09:00",
			"17:00"
		],
		[
			2,
			"09:00",
			"17:00"
		],
		[
			3,
			"09:00",
			"17:00"
		],
		[
			4,
			"09:00",
			"17:00"
		],
		[
			5,
			"09:00",
			"13:00"
		],
		[
			6,
			"09:00",
			"13:00"
		]
	]) await sql`
          insert into doctor_availability (id, doctor_id, day_of_week, start_time, end_time)
          values (${id()}, ${context.userId}, ${day}, ${start}, ${end})
        `;
	return { profile: {
		...await ensureProfile(context.userId),
		role: "doctor"
	} };
});
var updateProfile_createServerFn_handler = createServerRpc({
	id: "fa5bd18249aca311fb2172aea086d71a0d81cd5af6ea3e635a935cba6dceeadc",
	name: "updateProfile",
	filename: "src/lib/server/clinic.ts"
}, (opts) => updateProfile.__executeServer(opts));
var updateProfile = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input).handler(updateProfile_createServerFn_handler, async ({ context, data }) => {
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
	return (await sql`select * from profiles where user_id = ${context.userId}`)[0];
});
var getStats_createServerFn_handler = createServerRpc({
	id: "dce42ec8fe8f27d79ebacf73a8abce6648c9c6000e6abb07c23b90ed4d49d8a3",
	name: "getStats",
	filename: "src/lib/server/clinic.ts"
}, (opts) => getStats.__executeServer(opts));
var getStats = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(getStats_createServerFn_handler, async ({ context }) => {
	const sql = await getSql();
	const me = await ensureProfile(context.userId);
	const visits = await sql`
      select count(*)::int as n from appointments
      where doctor_id = ${context.userId} or patient_id = ${context.userId}
    `;
	let patients = 0;
	let pending = 0;
	let hours = 0;
	if (me.role === "doctor") {
		patients = (await sql`
        select count(distinct patient_id)::int as n from appointments where doctor_id = ${context.userId}
      `)[0]?.n ?? 0;
		pending = (await sql`
        select count(*)::int as n from appointments where doctor_id = ${context.userId} and status = 'pending'
      `)[0]?.n ?? 0;
		hours = (await sql`
        select count(*)::int as n from doctor_availability where doctor_id = ${context.userId}
      `)[0]?.n ?? 0;
	}
	return {
		visits: visits[0]?.n ?? 0,
		patients,
		pending,
		hours
	};
});
var listAppointments_createServerFn_handler = createServerRpc({
	id: "9caaf5ad69636df33eae902219685e0464c379554e27c440db716a1adc6670df",
	name: "listAppointments",
	filename: "src/lib/server/clinic.ts"
}, (opts) => listAppointments.__executeServer(opts));
var listAppointments = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(listAppointments_createServerFn_handler, async ({ context }) => {
	const sql = await getSql();
	const rows = await sql`
      select a.*,
        case when ${(await ensureProfile(context.userId)).role} = 'doctor' then p.full_name else d.full_name end as other_name
      from appointments a
      left join profiles p on p.user_id = a.patient_id
      left join profiles d on d.user_id = a.doctor_id
      where a.doctor_id = ${context.userId} or a.patient_id = ${context.userId}
      order by a.scheduled_at desc
    `;
	const files = await sql`
      select f.* from shared_files f
      join appointments a on a.id = f.appointment_id
      where a.doctor_id = ${context.userId} or a.patient_id = ${context.userId}
    `;
	const byAppt = /* @__PURE__ */ new Map();
	for (const f of files) {
		const list = byAppt.get(f.appointment_id) ?? [];
		list.push({
			...f,
			content: null
		});
		byAppt.set(f.appointment_id, list);
	}
	return rows.map((r) => ({
		...r,
		files: byAppt.get(r.id) ?? []
	}));
});
var listOpenSlots_createServerFn_handler = createServerRpc({
	id: "cf2726ffdd80ec98f63b7c721bd64d5e8fe2700860652fe0f2d71b9c212e9021",
	name: "listOpenSlots",
	filename: "src/lib/server/clinic.ts"
}, (opts) => listOpenSlots.__executeServer(opts));
var listOpenSlots = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(listOpenSlots_createServerFn_handler, async () => {
	const doctor = await doctorRow();
	if (!doctor) return {
		doctor: null,
		slots: []
	};
	const sql = await getSql();
	const hours = await sql`
      select day_of_week, start_time, end_time from doctor_availability where doctor_id = ${doctor.user_id}
    `;
	const taken = await sql`
      select scheduled_at from appointments
      where doctor_id = ${doctor.user_id} and status in ('pending','confirmed')
    `;
	const takenSet = new Set(taken.map((t) => new Date(t.scheduled_at).getTime()));
	const slots = [];
	const now = Date.now() + 18e5;
	for (let i = 0; i < 14; i++) {
		const day = /* @__PURE__ */ new Date();
		day.setTime(day.getTime() + i * 864e5);
		const ymd = new Intl.DateTimeFormat("en-CA", {
			timeZone: "Asia/Kuala_Lumpur",
			year: "numeric",
			month: "2-digit",
			day: "2-digit"
		}).format(day);
		const dow = (/* @__PURE__ */ new Date(`${ymd}T12:00:00+08:00`)).getDay();
		const windows = hours.filter((h) => h.day_of_week === dow);
		for (const w of windows) {
			const [sh, sm] = w.start_time.split(":").map(Number);
			const [eh, em] = w.end_time.split(":").map(Number);
			let mins = sh * 60 + sm;
			const end = eh * 60 + em;
			while (mins + 30 <= end) {
				const hh = String(Math.floor(mins / 60)).padStart(2, "0");
				const mm = String(mins % 60).padStart(2, "0");
				const isoDate = /* @__PURE__ */ new Date(`${ymd}T${hh}:${mm}:00+08:00`);
				if (isoDate.getTime() > now && !takenSet.has(isoDate.getTime())) slots.push({
					iso: isoDate.toISOString(),
					label: `${hh}:${mm}`,
					day: ymd
				});
				mins += 30;
			}
		}
	}
	return {
		doctor,
		slots: slots.slice(0, 80)
	};
});
var bookAppointment_createServerFn_handler = createServerRpc({
	id: "3a17c74c340418d75886313cabd377b9a00655be024875fc82222279493716f9",
	name: "bookAppointment",
	filename: "src/lib/server/clinic.ts"
}, (opts) => bookAppointment.__executeServer(opts));
var bookAppointment = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input).handler(bookAppointment_createServerFn_handler, async ({ context, data }) => {
	if (!data.consent) throw new Error("Consent is required.");
	if (!data.scheduledAt) throw new Error("Please pick a slot.");
	const doctor = await doctorRow();
	if (!doctor) throw new Error("The clinician desk is not set up yet.");
	if (doctor.user_id === context.userId) throw new Error("The clinician cannot book as a patient.");
	const when = new Date(data.scheduledAt);
	if (Number.isNaN(when.getTime()) || when.getTime() < Date.now()) throw new Error("That slot is no longer valid.");
	const sql = await getSql();
	if ((await sql`
      select count(*)::int as n from appointments
      where doctor_id = ${doctor.user_id}
        and scheduled_at = ${when.toISOString()}
        and status in ('pending','confirmed')
    `)[0]?.n) throw new Error("That slot was just taken.");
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
var setAppointmentStatus_createServerFn_handler = createServerRpc({
	id: "d5cbf03ba77f41890330ea46793ed6a49cb3457f18adf69ee8bab7a3f4f94ea5",
	name: "setAppointmentStatus",
	filename: "src/lib/server/clinic.ts"
}, (opts) => setAppointmentStatus.__executeServer(opts));
var setAppointmentStatus = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input).handler(setAppointmentStatus_createServerFn_handler, async ({ context, data }) => {
	const sql = await getSql();
	const me = await ensureProfile(context.userId);
	const appt = (await sql`select * from appointments where id = ${data.id} limit 1`)[0];
	if (!appt) throw new Error("Visit not found.");
	if (me.role === "doctor") {
		if (appt.doctor_id !== context.userId) throw new Error("Unauthorized");
	} else {
		if (appt.patient_id !== context.userId) throw new Error("Unauthorized");
		if (data.status !== "cancelled" || appt.status !== "pending") throw new Error("Patients can only cancel a pending request.");
	}
	const meeting = data.status === "confirmed" ? DOCTOR.meetingLink : appt.meeting_link;
	await sql`
      update appointments set status = ${data.status}, meeting_link = ${meeting ?? null}
      where id = ${data.id}
    `;
	return { ok: true };
});
var deleteAppointment_createServerFn_handler = createServerRpc({
	id: "4017b8cd2ed7eb109700277166ec57572b51416ff73b59656f46de17aff73db6",
	name: "deleteAppointment",
	filename: "src/lib/server/clinic.ts"
}, (opts) => deleteAppointment.__executeServer(opts));
var deleteAppointment = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((id) => id).handler(deleteAppointment_createServerFn_handler, async ({ context, data: apptId }) => {
	const sql = await getSql();
	const me = await ensureProfile(context.userId);
	const appt = (await sql`select * from appointments where id = ${apptId} limit 1`)[0];
	if (!appt) return { ok: true };
	if (!(me.role === "doctor" && appt.doctor_id === context.userId || appt.patient_id === context.userId && appt.status === "pending")) throw new Error("Unauthorized");
	await sql`delete from shared_files where appointment_id = ${apptId}`;
	await sql`delete from appointments where id = ${apptId}`;
	return { ok: true };
});
var saveNotes_createServerFn_handler = createServerRpc({
	id: "8b8c01f9034320d0c3443b6e92169d564f4c1327d8e940a3a5b050fd16cb0cad",
	name: "saveNotes",
	filename: "src/lib/server/clinic.ts"
}, (opts) => saveNotes.__executeServer(opts));
var saveNotes = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input).handler(saveNotes_createServerFn_handler, async ({ context, data }) => {
	const sql = await getSql();
	if ((await ensureProfile(context.userId)).role !== "doctor") throw new Error("Only the clinician can write notes.");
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
var listPatients_createServerFn_handler = createServerRpc({
	id: "36a2caf1d9529a7b760cf6667f118fb7167df72b92edef6db1b1d5828abc9f0d",
	name: "listPatients",
	filename: "src/lib/server/clinic.ts"
}, (opts) => listPatients.__executeServer(opts));
var listPatients = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(listPatients_createServerFn_handler, async ({ context }) => {
	if ((await ensureProfile(context.userId)).role !== "doctor") throw new Error("Only the clinician can view patients.");
	return (await getSql())`
      select p.user_id, p.full_name, min(p.created_at) as created_at, count(a.id)::int as visits
      from appointments a
      join profiles p on p.user_id = a.patient_id
      where a.doctor_id = ${context.userId}
      group by p.user_id, p.full_name
      order by min(p.created_at) desc
    `;
});
var listAvailability_createServerFn_handler = createServerRpc({
	id: "f79349997d5993f142603d65d244c2bc28fd6131b415c8a81d5a65cd9b996ce5",
	name: "listAvailability",
	filename: "src/lib/server/clinic.ts"
}, (opts) => listAvailability.__executeServer(opts));
var listAvailability = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(listAvailability_createServerFn_handler, async ({ context }) => {
	if ((await ensureProfile(context.userId)).role !== "doctor") throw new Error("Only the clinician can set hours.");
	return (await getSql())`
      select id, day_of_week, start_time, end_time
      from doctor_availability where doctor_id = ${context.userId}
      order by day_of_week, start_time
    `;
});
var addAvailability_createServerFn_handler = createServerRpc({
	id: "e29dc6377ba55436151bc572057cf45d7bb79ae71367eaabf0811e07112eff13",
	name: "addAvailability",
	filename: "src/lib/server/clinic.ts"
}, (opts) => addAvailability.__executeServer(opts));
var addAvailability = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input).handler(addAvailability_createServerFn_handler, async ({ context, data }) => {
	if ((await ensureProfile(context.userId)).role !== "doctor") throw new Error("Only the clinician can set hours.");
	if (!data.start || !data.end) throw new Error("Set start and end times.");
	await (await getSql())`
      insert into doctor_availability (id, doctor_id, day_of_week, start_time, end_time)
      values (${id()}, ${context.userId}, ${data.day}, ${data.start}, ${data.end})
    `;
	return { ok: true };
});
var removeAvailability_createServerFn_handler = createServerRpc({
	id: "cab8ae913673fe68442b72576795463816fe63e2b5915b017b00c45855319204",
	name: "removeAvailability",
	filename: "src/lib/server/clinic.ts"
}, (opts) => removeAvailability.__executeServer(opts));
var removeAvailability = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((slotId) => slotId).handler(removeAvailability_createServerFn_handler, async ({ context, data: slotId }) => {
	await (await getSql())`delete from doctor_availability where id = ${slotId} and doctor_id = ${context.userId}`;
	return { ok: true };
});
var uploadFile_createServerFn_handler = createServerRpc({
	id: "2d500c1f164784c75b01927c266caef123b232f89d36406f791d1e11318cfbf7",
	name: "uploadFile",
	filename: "src/lib/server/clinic.ts"
}, (opts) => uploadFile.__executeServer(opts));
var uploadFile = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input).handler(uploadFile_createServerFn_handler, async ({ context, data }) => {
	if (data.content.length > 95e4) throw new Error("File is too large (keep under 700 KB).");
	const sql = await getSql();
	const appt = (await sql`select * from appointments where id = ${data.appointmentId} limit 1`)[0];
	if (!appt) throw new Error("Visit not found.");
	if (appt.doctor_id !== context.userId && appt.patient_id !== context.userId) throw new Error("Unauthorized");
	await sql`
      insert into shared_files (id, appointment_id, uploaded_by, file_name, file_type, file_size, content)
      values (${id()}, ${data.appointmentId}, ${context.userId}, ${data.fileName}, ${data.fileType}, ${data.content.length}, ${data.content})
    `;
	return { ok: true };
});
var getFile_createServerFn_handler = createServerRpc({
	id: "845e27f7fea2a3459016b5b1177acf5bec7e80aa9b6f2a5f196eae785ac9eb2d",
	name: "getFile",
	filename: "src/lib/server/clinic.ts"
}, (opts) => getFile.__executeServer(opts));
var getFile = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((fileId) => fileId).handler(getFile_createServerFn_handler, async ({ context, data: fileId }) => {
	const file = (await (await getSql())`
      select f.*, a.doctor_id, a.patient_id
      from shared_files f
      join appointments a on a.id = f.appointment_id
      where f.id = ${fileId}
      limit 1
    `)[0];
	if (!file) throw new Error("File not found.");
	if (file.doctor_id !== context.userId && file.patient_id !== context.userId) throw new Error("Unauthorized");
	return {
		fileName: file.file_name,
		fileType: file.file_type,
		content: file.content
	};
});
var deleteFile_createServerFn_handler = createServerRpc({
	id: "b83a3d1f4a1506c920677aaf90c60d54954eba846c060ca8dc3c3299c02c2718",
	name: "deleteFile",
	filename: "src/lib/server/clinic.ts"
}, (opts) => deleteFile.__executeServer(opts));
var deleteFile = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((fileId) => fileId).handler(deleteFile_createServerFn_handler, async ({ context, data: fileId }) => {
	const sql = await getSql();
	if ((await ensureProfile(context.userId)).role !== "doctor") throw new Error("Only the clinician can delete files.");
	await sql`
      delete from shared_files
      where id = ${fileId}
        and appointment_id in (select id from appointments where doctor_id = ${context.userId})
    `;
	return { ok: true };
});
var listLibrary_createServerFn_handler = createServerRpc({
	id: "7ef0489fdcbb55dc3bcd1f7e6467745609576f84cc27caa3edb4dbb1a89a0563",
	name: "listLibrary",
	filename: "src/lib/server/clinic.ts"
}, (opts) => listLibrary.__executeServer(opts));
var listLibrary = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(listLibrary_createServerFn_handler, async ({ context }) => {
	return (await getSql())`
      select * from saved_articles where user_id = ${context.userId} order by created_at desc
    `;
});
var saveArticle_createServerFn_handler = createServerRpc({
	id: "3afd05dc91b0f9d32b6ce04e3ac07eabe9f746a69c1e9a736eda3180ee4034c1",
	name: "saveArticle",
	filename: "src/lib/server/clinic.ts"
}, (opts) => saveArticle.__executeServer(opts));
var saveArticle = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input).handler(saveArticle_createServerFn_handler, async ({ context, data }) => {
	const sql = await getSql();
	if ((await sql`
      select count(*)::int as n from saved_articles where user_id = ${context.userId} and pubmed_id = ${data.id}
    `)[0]?.n) return {
		ok: true,
		already: true
	};
	await sql`
      insert into saved_articles (id, user_id, pubmed_id, title, authors, source, pubdate, note)
      values (${id()}, ${context.userId}, ${data.id}, ${data.title}, ${data.authors}, ${data.source}, ${data.pubdate}, '')
    `;
	return {
		ok: true,
		already: false
	};
});
var updateArticleNote_createServerFn_handler = createServerRpc({
	id: "b3864ad6a259d902113ec83babbdd1ff340478a64df3fa05a2baf8bceab9dea4",
	name: "updateArticleNote",
	filename: "src/lib/server/clinic.ts"
}, (opts) => updateArticleNote.__executeServer(opts));
var updateArticleNote = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input).handler(updateArticleNote_createServerFn_handler, async ({ context, data }) => {
	await (await getSql())`update saved_articles set note = ${data.note} where id = ${data.id} and user_id = ${context.userId}`;
	return { ok: true };
});
var deleteArticle_createServerFn_handler = createServerRpc({
	id: "7482e4bf6417048f355881981f3e059c7bacf7a9eb4bd325f731da6d41efc82d",
	name: "deleteArticle",
	filename: "src/lib/server/clinic.ts"
}, (opts) => deleteArticle.__executeServer(opts));
var deleteArticle = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((articleId) => articleId).handler(deleteArticle_createServerFn_handler, async ({ context, data: articleId }) => {
	await (await getSql())`delete from saved_articles where id = ${articleId} and user_id = ${context.userId}`;
	return { ok: true };
});
var recordDocument_createServerFn_handler = createServerRpc({
	id: "c92b87e551ff18558feab24996f2eaa87265403e201147026bea95de12bc78b9",
	name: "recordDocument",
	filename: "src/lib/server/clinic.ts"
}, (opts) => recordDocument.__executeServer(opts));
var recordDocument = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input).handler(recordDocument_createServerFn_handler, async ({ context, data }) => {
	if ((await ensureProfile(context.userId)).role !== "doctor") throw new Error("Only the clinician can issue documents.");
	await (await getSql())`
      insert into issued_documents (id, doctor_id, patient_name, doc_type, payload)
      values (${id()}, ${context.userId}, ${data.patientName}, ${data.docType}, ${data.payload})
    `;
	return { ok: true };
});
//#endregion
export { addAvailability_createServerFn_handler, bookAppointment_createServerFn_handler, claimClinician_createServerFn_handler, deleteAppointment_createServerFn_handler, deleteArticle_createServerFn_handler, deleteFile_createServerFn_handler, getClinicHours_createServerFn_handler, getFile_createServerFn_handler, getMe_createServerFn_handler, getStats_createServerFn_handler, listAppointments_createServerFn_handler, listAvailability_createServerFn_handler, listLibrary_createServerFn_handler, listOpenSlots_createServerFn_handler, listPatients_createServerFn_handler, recordDocument_createServerFn_handler, removeAvailability_createServerFn_handler, saveArticle_createServerFn_handler, saveNotes_createServerFn_handler, searchPubmed_createServerFn_handler, setAppointmentStatus_createServerFn_handler, updateArticleNote_createServerFn_handler, updateProfile_createServerFn_handler, uploadFile_createServerFn_handler };
