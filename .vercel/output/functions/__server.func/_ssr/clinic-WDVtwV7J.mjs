import { n as createMiddleware } from "./ssr.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/clinic-WDVtwV7J.js
/**
* Auth middleware for server functions — the standard way to get the caller's
* verified user id. When deployed the session cookie is same-origin and rides
* along automatically. In the live preview the client also forwards the bearer
* token (partitioned cookies) via the `.client` hook below — call sites do not
* thread it themselves.
*
*   import { createServerFn } from "@tanstack/react-start";
*   import { getSql } from "@/lib/db";
*   import { authMiddleware } from "@/lib/auth/middleware";
*
*   export const listTodos = createServerFn({ method: "GET" })
*     .middleware([authMiddleware])
*     .handler(async ({ context }) => {
*       const sql = await getSql();
*       return sql`select * from todos where user_id = ${context.userId}`;
*     });
*
* Signed out with auth on (live preview included) -> throws `UnauthorizedError`
* (see `verify.server.ts`). With auth disabled (`VITE_AUTH_ENABLED=false`, the
* shipped default) it resolves the shared dev user — but throws instead when a
* `DATABASE_URL` is also set, so an app without sign-in must not use this at
* all. On the auth-on path, use it on every server function that touches
* per-user data and scope every query by `context.userId`.
*/
var authMiddleware = createMiddleware({ type: "function" }).client(async ({ next }) => {
	const { getBearerToken } = await import("./client-B40BzJxt.mjs").then((n) => n.n).then((n) => n.n);
	return next({ sendContext: { bearerToken: getBearerToken() ?? void 0 } });
}).server(async ({ next, context }) => {
	const { assertSameSiteRequest } = await import("./isolation.server-CGNg1r0B.mjs");
	const { requireUserId } = await import("./verify.server-DFOKmE-P.mjs");
	assertSameSiteRequest();
	return next({ context: { userId: await requireUserId(context.bearerToken) } });
});
var DOCTOR = {
	fullName: "Dr Kavesh Patmanathan",
	shortName: "Dr Kavesh",
	mmcNo: "79582",
	qualification: "MD (Russian National Research Medical University), June 2015",
	registrationDate: "25 Oct 2018",
	place: "Kuala Lumpur",
	address: "No. 1 Lorong Awan Jawa, Taman Yarl, 58200 Kuala Lumpur",
	specialty: "General practice",
	meetingLink: "https://meet.google.com/hjq-rejo-ubj",
	visitMinutes: 30
};
var DAYS = [
	{
		i: 0,
		en: "Sunday",
		ms: "Ahad",
		short: "Sun"
	},
	{
		i: 1,
		en: "Monday",
		ms: "Isnin",
		short: "Mon"
	},
	{
		i: 2,
		en: "Tuesday",
		ms: "Selasa",
		short: "Tue"
	},
	{
		i: 3,
		en: "Wednesday",
		ms: "Rabu",
		short: "Wed"
	},
	{
		i: 4,
		en: "Thursday",
		ms: "Khamis",
		short: "Thu"
	},
	{
		i: 5,
		en: "Friday",
		ms: "Jumaat",
		short: "Fri"
	},
	{
		i: 6,
		en: "Saturday",
		ms: "Sabtu",
		short: "Sat"
	}
];
var RED_FLAGS = [
	{
		id: "chest",
		en: "Chest pain or pressure",
		ms: "Sakit atau tekanan di dada"
	},
	{
		id: "breath",
		en: "Severe shortness of breath",
		ms: "Sesak nafas teruk"
	},
	{
		id: "stroke",
		en: "Face droop, arm weakness, or speech difficulty",
		ms: "Muka tergantung, kelemahan lengan, atau susah bercakap"
	},
	{
		id: "bleed",
		en: "Uncontrolled bleeding",
		ms: "Pendarahan tidak terkawal"
	},
	{
		id: "neuro",
		en: "Sudden confusion, seizure, or loss of consciousness",
		ms: "Kekeliruan tiba-tiba, sawan, atau hilang kesedaran"
	},
	{
		id: "preg",
		en: "Heavy bleeding in pregnancy",
		ms: "Pendarahan banyak semasa hamil"
	}
];
var MS_MEDICAL_TERMS = {
	demam: "fever",
	"sakit kepala": "headache",
	batuk: "cough",
	"kencing manis": "diabetes mellitus",
	"darah tinggi": "hypertension",
	"tekanan darah tinggi": "hypertension",
	"sakit perut": "abdominal pain",
	"cirit-birit": "diarrhea",
	sembelit: "constipation",
	asma: "asthma",
	denggi: "dengue",
	"demam denggi": "dengue fever",
	strok: "stroke",
	"angin ahmar": "stroke",
	"serangan jantung": "myocardial infarction",
	"selsema": "common cold",
	"alahan": "allergy",
	"sakit sendi": "arthralgia",
	"jangkitan saluran kencing": "urinary tract infection",
	"kolesterol": "hyperlipidemia",
	"asma bronkial": "bronchial asthma",
	"sakit belakang": "low back pain",
	"migrain": "migraine",
	"anemia": "anaemia",
	"tiroid": "thyroid",
	"gout": "gout",
	"penyakit jantung": "heart disease"
};
function expandMalayQuery(query) {
	if (!query.trim()) return query;
	const lower = query.toLowerCase().trim();
	const keys = Object.keys(MS_MEDICAL_TERMS).sort((a, b) => b.length - a.length);
	for (const ms of keys) {
		if (lower === ms) return MS_MEDICAL_TERMS[ms];
		if (lower.includes(ms)) return lower.replace(ms, MS_MEDICAL_TERMS[ms]);
	}
	const mapped = lower.split(/\s+/).map((w) => MS_MEDICAL_TERMS[w] || w).join(" ");
	return mapped !== lower ? mapped : query;
}
var HUB_TOPICS = [
	{
		id: "water",
		yt: "fSRxZXbQVxA"
	},
	{ id: "bmi" },
	{ id: "dengue" },
	{ id: "fasting" },
	{
		id: "microbiome",
		yt: "dA_LdHNcXYI"
	},
	{
		id: "nutrition",
		yt: "l20tVzngVos"
	},
	{ id: "guidelines" },
	{ id: "research" }
];
//#endregion
export { authMiddleware as a, RED_FLAGS as i, DOCTOR as n, expandMalayQuery as o, HUB_TOPICS as r, DAYS as t };
