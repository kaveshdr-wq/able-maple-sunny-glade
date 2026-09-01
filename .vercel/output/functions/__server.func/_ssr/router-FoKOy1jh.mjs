import { o as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { S as require_jsx_runtime, _ as createRootRoute, d as HeadContent, g as createFileRoute, h as lazyRouteComponent, m as Outlet, p as createRouter, u as Scripts, x as useRouter } from "../_libs/@tanstack/react-router+[...].mjs";
import { s as __exportAll } from "./ssr.mjs";
import { L as string, N as number, P as object, R as union, j as literal } from "../_libs/@better-auth/core+[...].mjs";
import { n as auth } from "./server-BXTN2a52.mjs";
import { a as TriangleAlert } from "../_libs/lucide-react.mjs";
import { t as Toaster } from "../_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-FoKOy1jh.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function AppErrorComponent({ error }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex min-h-screen flex-col items-center justify-center gap-3 px-6 text-center bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-red-500",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
					className: "size-10",
					strokeWidth: 2
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-lg font-semibold",
				children: "Something went wrong"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-md text-sm break-words text-zinc-500 dark:text-zinc-400",
				children: error.message || "An unexpected error occurred. Try reloading the page."
			})
		]
	});
}
/**
* App-wide client provider mounted once near the root (in `src/routes/__root.tsx`):
*
*   <AuthProvider><Outlet /></AuthProvider>
*
* Better Auth's React client (`@/lib/auth/client`) needs NO context provider —
* its `useSession()` works standalone — so this is a passthrough today. It's
* kept as the single, stable mount point for any future client-side providers
* (e.g. a toast or theme provider) without churning the root shell.
*/
function AuthProvider({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
function isGrokEmbedderOrigin(origin) {
	try {
		const url = new URL(origin);
		if (url.protocol !== "https:" && url.protocol !== "http:") return false;
		const host = url.hostname.toLowerCase();
		if (host === "grok.com" || host.endsWith(".grok.com")) return true;
		if (host === "localhost" || host === "127.0.0.1" || host === "[::1]") return true;
		return false;
	} catch {
		return false;
	}
}
function isSandboxPreviewGuestHost(hostname) {
	const host = hostname.toLowerCase();
	return host === "grok-sandbox.com" || host.endsWith(".grok-sandbox.com");
}
function isRemintPreviewPair(guestHost, parentHost) {
	const guest = guestHost.toLowerCase();
	const parent = parentHost.toLowerCase();
	const i = guest.indexOf(".preview.");
	if (i <= 0) return false;
	const label = guest.slice(0, i);
	const rest = guest.slice(i + 9);
	if (label.includes(".") || !rest.includes(".")) return false;
	return parent === rest || parent === `grok.${rest}`;
}
function resolveParentEmbedderOrigin(parentIsSelf, referrer, ancestorOrigin, guestHostname = "") {
	if (parentIsSelf) return null;
	for (const candidate of [referrer, ancestorOrigin ?? ""].filter(Boolean)) try {
		const url = new URL(candidate.includes("://") ? candidate : `https://${candidate}`);
		if (url.protocol !== "https:" && url.protocol !== "http:") continue;
		if (isGrokEmbedderOrigin(url.origin)) return url.origin;
		if (isSandboxPreviewGuestHost(guestHostname) || isRemintPreviewPair(guestHostname, url.hostname)) return url.origin;
	} catch {}
	return null;
}
/**
* Guest side of the grok-web ↔ sandbox preview postMessage bridge.
*
* Activates only when this page is framed by an allowlisted Grok embedder.
* Top-level runs (download/export, local `npm run dev`, deployed sites) noop.
*/
var PREVIEW_BRIDGE_CHANNEL = "grok-preview-bridge";
var EnvelopeSchema = object({
	channel: literal(PREVIEW_BRIDGE_CHANNEL),
	version: number().int().positive(),
	type: string().min(1)
});
var HelloSchema = EnvelopeSchema.extend({ type: literal("hello") });
var NavigateSchema = EnvelopeSchema.extend({
	type: literal("navigate"),
	path: string().min(1)
});
var HistorySchema = EnvelopeSchema.extend({
	type: literal("history"),
	delta: union([literal(-1), literal(1)])
});
function isSafeBridgePath(path) {
	if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\")) return false;
	try {
		return new URL(path, "https://preview.invalid").origin === "https://preview.invalid";
	} catch {
		return false;
	}
}
/**
* Install host↔guest messaging. Returns a dispose function.
* Noops (returns a no-op dispose) when not embedded under a Grok parent.
*/
function installPreviewHostBridge(options = {}) {
	if (typeof window === "undefined") return () => {};
	const ancestorOrigin = typeof location.ancestorOrigins !== "undefined" && location.ancestorOrigins.length > 0 ? location.ancestorOrigins[0] : null;
	const parentOrigin = resolveParentEmbedderOrigin(window.parent === window, document.referrer, ancestorOrigin, window.location.hostname);
	if (parentOrigin === null) return () => {};
	const ROOT_STATE_KEY = "__grokPreviewBridgeRoot";
	const originalPushState = window.history.pushState.bind(window.history);
	const originalReplaceState = window.history.replaceState.bind(window.history);
	const isAtHistoryRoot = () => {
		const state = window.history.state;
		return Boolean(state && typeof state === "object" && state[ROOT_STATE_KEY] === true);
	};
	try {
		const current = window.history.state;
		if (!(current !== null && typeof current === "object" && Object.prototype.hasOwnProperty.call(current, ROOT_STATE_KEY))) {
			const isRoot = window.history.length <= 1;
			originalReplaceState(current && typeof current === "object" ? {
				...current,
				[ROOT_STATE_KEY]: isRoot
			} : { [ROOT_STATE_KEY]: isRoot }, "", window.location.href);
		}
	} catch {}
	const post = (message) => {
		window.parent.postMessage(message, parentOrigin);
	};
	const reportLocation = () => {
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "location",
			path: window.location.pathname || "/",
			search: window.location.search,
			hash: window.location.hash
		});
	};
	const reportRoutes = () => {
		const paths = options.getRoutePaths?.() ?? [];
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "routes",
			paths
		});
	};
	const defaultNavigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		try {
			const url = new URL(path, window.location.origin);
			if (url.origin !== window.location.origin) return;
			const next = `${url.pathname}${url.search}${url.hash}`;
			window.history.pushState(window.history.state, "", next);
			window.dispatchEvent(new PopStateEvent("popstate", { state: window.history.state }));
		} catch {}
	};
	const navigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		if (options.navigate) {
			options.navigate(path);
			return;
		}
		defaultNavigate(path);
	};
	const announce = () => {
		reportLocation();
		reportRoutes();
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "ready"
		});
	};
	const onMessage = (event) => {
		if (event.source !== window.parent) return;
		if (event.origin !== parentOrigin) return;
		const envelope = EnvelopeSchema.safeParse(event.data);
		if (!envelope.success || envelope.data.version !== 1) return;
		if (envelope.data.type === "hello") {
			if (!HelloSchema.safeParse(event.data).success) return;
			announce();
			return;
		}
		if (envelope.data.type === "navigate") {
			const parsed = NavigateSchema.safeParse(event.data);
			if (!parsed.success) return;
			navigate(parsed.data.path);
			queueMicrotask(reportLocation);
			return;
		}
		if (envelope.data.type === "history") {
			const parsed = HistorySchema.safeParse(event.data);
			if (!parsed.success) return;
			if (parsed.data.delta === -1 && isAtHistoryRoot()) return;
			window.history.go(parsed.data.delta);
		}
	};
	const onPopState = () => {
		reportLocation();
	};
	const onHashChange = () => {
		reportLocation();
	};
	window.history.pushState = (data, unused, url) => {
		const next = data && typeof data === "object" ? {
			...data,
			[ROOT_STATE_KEY]: false
		} : data;
		originalPushState(next, unused, url);
		reportLocation();
	};
	window.history.replaceState = (data, unused, url) => {
		const next = isAtHistoryRoot() ? {
			...data && typeof data === "object" ? data : {},
			[ROOT_STATE_KEY]: true
		} : data;
		originalReplaceState(next, unused, url);
		reportLocation();
	};
	window.addEventListener("message", onMessage);
	window.addEventListener("popstate", onPopState);
	window.addEventListener("hashchange", onHashChange);
	announce();
	return () => {
		window.removeEventListener("message", onMessage);
		window.removeEventListener("popstate", onPopState);
		window.removeEventListener("hashchange", onHashChange);
		window.history.pushState = originalPushState;
		window.history.replaceState = originalReplaceState;
	};
}
/** Collect static path patterns from a TanStack route tree (best-effort). */
function collectRoutePathsFromTree(routeTree) {
	const paths = /* @__PURE__ */ new Set();
	const walk = (node) => {
		if (!node || typeof node !== "object") return;
		const record = node;
		const full = typeof record.fullPath === "string" ? record.fullPath : typeof record.path === "string" ? record.path : null;
		if (full !== null && full !== "") paths.add(full.startsWith("/") ? full : `/${full}`);
		else if (full === "") paths.add("/");
		const children = record.children;
		if (Array.isArray(children)) for (const child of children) walk(child);
		else if (children && typeof children === "object") for (const child of Object.values(children)) walk(child);
	};
	walk(routeTree);
	return [...paths];
}
/**
* Mount once in `__root.tsx` so the Grok preview chrome can drive navigation
* (and later receive registered routes). Noops when the app is not embedded.
*/
function PreviewHostBridge() {
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		return installPreviewHostBridge({
			navigate: (path) => {
				router.history.push(path);
			},
			getRoutePaths: () => collectRoutePathsFromTree(router.routeTree)
		});
	}, [router]);
	return null;
}
var DICT = {
	en: {
		brand_sub: "Personal virtual clinic",
		emergency: "Emergency 999",
		nav_hub: "Health Hub",
		nav_how: "How it works",
		nav_care: "Care check",
		btn_signin: "Sign in",
		btn_signup: "Create account",
		btn_logout: "Sign out",
		btn_clinic: "My clinic",
		hero_kicker: "MMC Full Registration No. 79582",
		hero_lead: "A named general practitioner in Kuala Lumpur — private video visits for uncomplicated primary care, without a clinic queue or a faceless marketplace.",
		hero_cta: "Book a consultation",
		hero_secondary: "Is virtual care right?",
		hero_registered: "Fully registered 25 Oct 2018",
		hero_mmc: "Malaysian Medical Council",
		hero_place: "Taman Yarl · Kuala Lumpur",
		hero_named: "One doctor. Accountable to you.",
		trust_mmc: "MMC 79582",
		trust_reg: "Registered 2018",
		trust_visit: "30-minute visits",
		trust_lang: "English & Bahasa Melayu",
		service_kicker: "The practice",
		service_title: "What this clinic is for",
		service_video: "Video consultation",
		service_video_desc: "Scheduled 30-minute visits for uncomplicated issues, from wherever you are in Malaysia.",
		service_rx: "Prescription advice",
		service_rx_desc: "Medication review when a physical examination is not required.",
		service_labs: "Labs & imaging",
		service_labs_desc: "Interpretation of blood tests, X-rays, and reports you upload before the visit.",
		service_referral: "Referral letters",
		service_referral_desc: "Written referrals to specialists when clinically indicated, on clinic letterhead.",
		why_kicker: "Not a marketplace",
		why_title: "Why a personal virtual clinic",
		why_1_t: "A named GP, not a rota",
		why_1_d: "You see Dr Kavesh — MMC 79582 — not whoever is on shift. Continuity is the clinical product.",
		why_2_t: "Safety before booking",
		why_2_d: "A 30-second care check screens emergencies and conditions that need hands-on examination.",
		why_3_t: "Malaysian, bilingual, MMC-led",
		why_3_d: "Bahasa Melayu is first-class. Documents follow MMC telemedicine guidance, not a US template.",
		how_kicker: "The visit",
		how_title: "How a consultation works",
		how_1_t: "Check, then book",
		how_1_d: "Run the care navigator, pick a live slot in KL time, and send a short history.",
		how_2_t: "Prepare the room",
		how_2_d: "Have your IC, medication list, and any labs ready. Confirmed visits open a private video room.",
		how_3_t: "Advice you can keep",
		how_3_d: "After the call: a summary, referral, or prescription advice — and a written record in your visits.",
		care_kicker: "Care navigator",
		care_title: "Is virtual care right for this?",
		care_sub: "A 30-second clinical screen before you book. Emergencies always go to 999 — never a video queue.",
		care_q1: "Are you having any of these right now?",
		care_none: "None of these",
		care_q2: "Does this need a physical examination?",
		care_q2_hint: "Wounds, ear pain, abdominal tenderness, new lumps, or anything you would normally be examined for in person.",
		care_inperson: "Yes — I likely need to be examined",
		care_virtual: "No — advice, results, or a follow-up",
		care_ok: "A video visit is appropriate for uncomplicated advice, results review, and follow-up.",
		care_book: "Continue to book",
		care_back: "Start over",
		care_emergency: "This needs emergency care. Call 999 now — do not wait for a video visit.",
		care_call: "Call 999",
		care_inperson_msg: "Virtual care is not a substitute for examination. Please attend a clinic or emergency department in person.",
		hub_kicker: "Health Hub",
		hub_title: "Research-backed tools, free — no account required",
		hub_sub: "Written for Malaysia: Asian BMI cut-offs, dengue, fasting, and PubMed in Bahasa or English.",
		hub_water: "Water",
		hub_water_desc: "Tropical hydration",
		hub_bmi: "BMI",
		hub_bmi_desc: "Asian cut-offs",
		hub_dengue: "Dengue",
		hub_dengue_desc: "When to 999",
		hub_fasting: "Fasting",
		hub_fasting_desc: "Ramadan care",
		hub_micro: "Microbiome",
		hub_micro_desc: "Gut health",
		hub_nutrition: "Nutrition",
		hub_nutrition_desc: "Food guide",
		hub_guide: "Guidelines",
		hub_guide_desc: "Trusted sources",
		hub_research: "PubMed",
		hub_research_desc: "Search",
		hub_cta: "Ready for personal advice?",
		hub_cta_btn: "Book with Dr Kavesh",
		hub_edu: "Education only — not a personal diagnosis.",
		practice_title: "Practice notes",
		practice_text: "Virtual care is suitable when a physical examination is not required. It is not for emergencies. Dr Kavesh practices under Malaysian Medical Council guidance for telemedicine.",
		practice_note: "Not for emergencies. Call 999.",
		hours_title: "Clinic hours this week",
		hours_empty: "By appointment · typically weekday mornings in KL time.",
		hours_tz: "All times Asia/Kuala_Lumpur",
		footer_addr: "No. 1 Lorong Awan Jawa, Taman Yarl, 58200 Kuala Lumpur",
		auth_back: "Back to clinic home",
		auth_title_in: "Sign in to the practice",
		auth_title_up: "Create a patient account",
		auth_sub: "Secure telehealth · MMC 79582",
		auth_email: "Email",
		auth_password: "Password",
		auth_signin: "Sign in",
		auth_no_account: "Don't have an account?",
		auth_signup_link: "Create one",
		auth_fullname: "Full name",
		auth_signup_info: "Create an account to book a private video consultation with Dr Kavesh Patmanathan (MMC 79582).",
		auth_signup_btn: "Create account",
		auth_have_account: "Already have an account?",
		auth_signin_link: "Sign in",
		auth_or: "or continue with",
		auth_clinician: "I am the clinician claiming this practice",
		auth_clinician_hint: "Only the first unclaimed sign-in can take the doctor desk. Patients should leave this off.",
		auth_fill: "Please fill in all fields.",
		tab_overview: "Overview",
		tab_visits: "Visits",
		tab_book: "Book",
		tab_patients: "Patients",
		tab_hours: "Hours",
		tab_docs: "Documents",
		tab_library: "Library",
		tab_profile: "Profile",
		stat_visits: "Visits",
		stat_patients: "Patients",
		stat_pending: "Pending",
		stat_hours: "Open slots / week",
		dash_hello: "Good day",
		dash_doctor: "Practice desk",
		dash_patient: "Your care",
		no_appointments: "No visits yet.",
		book_first: "Book your first consultation",
		book_title: "Request a visit",
		book_reason: "Reason for visit",
		book_reason_ph: "Follow-up, new symptoms, lab review…",
		book_history: "Brief history / symptoms",
		book_history_ph: "Duration, severity, current medications, allergies…",
		book_consent: "I understand this is a telemedicine consultation. I confirm my identity and consent to care being conducted remotely. I understand the limits of virtual care.",
		book_submit: "Request this slot",
		book_pick: "Choose a live slot (KL time)",
		book_none: "No open slots in the next two weeks. The practice will add hours shortly.",
		book_need_doctor: "The clinician desk is not claimed yet. Please check back shortly.",
		status_pending: "Pending",
		status_confirmed: "Confirmed",
		status_cancelled: "Cancelled",
		status_completed: "Completed",
		join_call: "Join video",
		accept: "Accept",
		decline: "Decline",
		notes: "Notes",
		upload: "Upload file",
		delete: "Delete",
		complete: "Mark complete",
		empty_patients: "No patients yet — they appear after the first booking.",
		hours_add: "Add hours",
		hours_day: "Day",
		hours_start: "Start",
		hours_end: "End",
		hours_save: "Save slot",
		hours_remove: "Remove",
		hours_none: "No weekly hours set.",
		doc_title: "Letterhead studio",
		doc_type: "Document type",
		doc_mc: "Medical certificate (sick leave)",
		doc_referral: "Referral letter",
		doc_summary: "Consultation summary",
		doc_mc_warning: "MMC guidance: medical sick certificates are generally not issued solely on teleconsultation without an appropriate prior physical examination where clinically required.",
		doc_patient: "Patient information",
		doc_name: "Full name",
		doc_ic: "IC / passport",
		doc_dob: "Date of birth",
		doc_gender: "Gender",
		doc_exam: "Consultation date",
		doc_diagnosis: "Diagnosis",
		doc_rest_from: "Rest from",
		doc_rest_to: "Rest to",
		doc_notes: "Additional notes",
		doc_ref_to: "Referred to",
		doc_ref_reason: "Reason for referral",
		doc_urgency: "Urgency",
		doc_routine: "Routine",
		doc_urgent: "Urgent",
		doc_emergency: "Emergency",
		doc_complaint: "Chief complaint",
		doc_assess: "Assessment",
		doc_plan: "Plan / advice",
		doc_sign: "Sign with mouse or finger",
		doc_clear: "Clear signature",
		doc_generate: "Generate on letterhead",
		doc_cancel: "Cancel",
		doc_only_doctor: "Only the clinician can issue documents.",
		notes_title: "Consultation notes",
		notes_justification: "Why telemedicine is appropriate",
		notes_consult: "History, findings, assessment",
		notes_rx: "Prescription / advice",
		notes_ref: "Referral notes",
		notes_consent: "Consent documented",
		notes_identity: "Identity confirmed",
		notes_save: "Save notes",
		lib_title: "Medical library",
		lib_help: "Search PubMed in Malay or English. Terms such as demam, denggi, kencing manis are mapped automatically.",
		lib_ph: "dengue fever, diabetes, darah tinggi…",
		lib_saved: "Saved for this account",
		lib_empty: "No saved articles yet.",
		lib_search: "Search",
		searching: "Searching PubMed…",
		no_results: "No results. Try fever, diabetes, hypertension, dengue.",
		enter_search: "Enter a search term.",
		search_expanded: "Malay term expanded",
		profile_title: "Your record",
		profile_save: "Save profile",
		profile_phone: "Mobile",
		profile_allergies: "Allergies",
		profile_meds: "Current medications",
		role_doctor: "Clinician",
		role_patient: "Patient",
		gender_select: "Select",
		gender_m: "Male",
		gender_f: "Female",
		gender_o: "Other",
		toast_welcome: "Welcome back.",
		toast_created: "Account created. You can sign in now.",
		toast_booked: "Visit requested. Waiting for confirmation.",
		toast_accepted: "Visit confirmed. Video room is ready.",
		toast_declined: "Visit declined.",
		toast_saved: "Saved.",
		toast_uploaded: "File attached.",
		toast_claimed: "Practice desk claimed.",
		toast_hours: "Hours updated.",
		toast_doc: "Letterhead opened — print or save as PDF.",
		toast_deleted: "Removed.",
		prep_title: "Bring to the visit",
		prep_1: "MyKad or passport, in view of the camera",
		prep_2: "A list of current medications and allergies",
		prep_3: "Recent blood tests or imaging, if this is a results review",
		prep_4: "A quiet room and a charged phone or laptop",
		bmi_title: "BMI — Asian classification",
		bmi_sub: "WHO Western Pacific cut-offs used in Malaysian practice, not the Western 25/30 thresholds.",
		bmi_h: "Height (cm)",
		bmi_w: "Weight (kg)",
		bmi_calc: "Calculate",
		bmi_note: "BMI is a screening tool, not a diagnosis. Muscle mass, age, and ethnicity affect interpretation. Discuss your own numbers in clinic.",
		hydra_title: "Tropical hydration",
		hydra_sub: "A starting range for hot, humid KL days — not a prescription.",
		hydra_w: "Weight (kg)",
		hydra_act: "Activity today",
		hydra_desk: "Mostly indoor / desk",
		hydra_mix: "Mixed, some outdoor",
		hydra_out: "Prolonged outdoor / labour",
		hydra_calc: "Estimate",
		hydra_note: "Increase with fever, diarrhoea, or Ramadan outdoor work. Seek care for dizziness or very dark urine.",
		dengue_title: "Dengue — when virtual care is wrong",
		dengue_p: "Malaysia remains endemic for dengue. Virtual care can discuss prevention and mild recovery. It cannot manage warning signs.",
		dengue_warn: "Warning signs — go to an emergency department now",
		dengue_1: "Severe abdominal pain, persistent vomiting",
		dengue_2: "Bleeding from gums, nose, or black stools",
		dengue_3: "Drowsiness, restlessness, or collapse",
		dengue_4: "Rapid breathing or cold clammy skin",
		fast_title: "Fasting & long-term medicines",
		fast_p: "During Ramadan, timing of diabetes, blood-pressure, and thyroid medicines often needs a plan — not a guess. Book a visit before the fasting month if you take regular medication.",
		fast_1: "Never skip a dose of insulin or heart medicine without advice",
		fast_2: "Hydrate at sahur and iftar; watch for dizziness",
		fast_3: "Pregnant, frail, or recently unwell patients should ask before fasting",
		nutri_1: "Vegetables & fruit — variety most days",
		nutri_2: "Protein — fish, eggs, legumes, lean meat, dairy alternatives",
		nutri_3: "Whole grains & starchy foods — measured portions",
		nutri_4: "Ultra-processed foods & sugary drinks — limit",
		loading: "Loading…",
		save: "Save",
		cancel: "Cancel",
		confirm: "Confirm",
		download: "Download",
		file_cap: "Images or PDF, under 700 KB."
	},
	ms: {
		brand_sub: "Klinik maya peribadi",
		emergency: "Kecemasan 999",
		nav_hub: "Hab Kesihatan",
		nav_how: "Cara ia berfungsi",
		nav_care: "Semakan jagaan",
		btn_signin: "Log masuk",
		btn_signup: "Daftar akaun",
		btn_logout: "Log keluar",
		btn_clinic: "Klinik saya",
		hero_kicker: "No. Pendaftaran Penuh MMC 79582",
		hero_lead: "Pengamal am bernama di Kuala Lumpur — sesi video peribadi untuk penjagaan primer yang tidak rumit, tanpa barisan klinik atau pasaran tanpa wajah.",
		hero_cta: "Tempah konsultasi",
		hero_secondary: "Sesuaikah jagaan maya?",
		hero_registered: "Berdaftar sepenuhnya 25 Okt 2018",
		hero_mmc: "Majlis Perubatan Malaysia",
		hero_place: "Taman Yarl · Kuala Lumpur",
		hero_named: "Seorang doktor. Bertanggungjawab kepada anda.",
		trust_mmc: "MMC 79582",
		trust_reg: "Berdaftar 2018",
		trust_visit: "Lawatan 30 minit",
		trust_lang: "Bahasa Melayu & Inggeris",
		service_kicker: "Amalan",
		service_title: "Untuk apa klinik ini",
		service_video: "Konsultasi video",
		service_video_desc: "Lawatan 30 minit bersesi untuk isu tidak rumit, dari mana-mana di Malaysia.",
		service_rx: "Nasihat preskripsi",
		service_rx_desc: "Semakan ubat apabila pemeriksaan fizikal tidak diperlukan.",
		service_labs: "Makmal & pengimejan",
		service_labs_desc: "Tafsiran ujian darah, X-ray, dan laporan yang anda muat naik sebelum sesi.",
		service_referral: "Surat rujukan",
		service_referral_desc: "Rujukan bertulis kepada pakar apabila ditunjukkan secara klinikal.",
		why_kicker: "Bukan pasaran",
		why_title: "Mengapa klinik maya peribadi",
		why_1_t: "GP bernama, bukan syif",
		why_1_d: "Anda berjumpa Dr Kavesh — MMC 79582 — bukan sesiapa yang sedang bertugas. Kesinambungan ialah produk klinikal.",
		why_2_t: "Keselamatan sebelum tempahan",
		why_2_d: "Semakan 30 saat menyaring kecemasan dan keadaan yang perlukan pemeriksaan bersemuka.",
		why_3_t: "Malaysia, dwibahasa, pimpinan MMC",
		why_3_d: "Bahasa Melayu setara. Dokumen mengikut panduan teleperubatan MMC, bukan templat asing.",
		how_kicker: "Lawatan",
		how_title: "Bagaimana konsultasi berjalan",
		how_1_t: "Semak, kemudian tempah",
		how_1_d: "Jalankan panduan jagaan, pilih slot masa KL, dan hantar sejarah ringkas.",
		how_2_t: "Sediakan bilik",
		how_2_d: "Sediakan KP, senarai ubat, dan keputusan makmal. Sesi disahkan membuka bilik video peribadi.",
		how_3_t: "Nasihat yang kekal",
		how_3_d: "Selepas panggilan: ringkasan, rujukan, atau nasihat preskripsi — dan rekod dalam lawatan anda.",
		care_kicker: "Panduan jagaan",
		care_title: "Adakah konsultasi maya sesuai untuk ini?",
		care_sub: "Semakan klinikal 30 saat sebelum tempah. Kecemasan sentiasa ke 999 — jangan tunggu giliran video.",
		care_q1: "Adakah anda mengalami mana-mana gejala ini sekarang?",
		care_none: "Tiada daripada senarai ini",
		care_q2: "Adakah keadaan ini memerlukan pemeriksaan fizikal?",
		care_q2_hint: "Luka, sakit telinga, kelembutan perut, benjolan baru, atau apa-apa yang biasanya diperiksa secara bersemuka.",
		care_inperson: "Ya — saya mungkin perlu diperiksa",
		care_virtual: "Tidak — nasihat, keputusan, atau susulan",
		care_ok: "Sesi video sesuai untuk nasihat tidak rumit, semakan keputusan, dan susulan.",
		care_book: "Teruskan tempah",
		care_back: "Mula semula",
		care_emergency: "Ini memerlukan rawatan kecemasan. Hubungi 999 sekarang — jangan tunggu sesi video.",
		care_call: "Hubungi 999",
		care_inperson_msg: "Penjagaan maya bukan pengganti pemeriksaan. Sila hadir ke klinik atau jabatan kecemasan secara bersemuka.",
		hub_kicker: "Hab Kesihatan",
		hub_title: "Alat berasaskan penyelidikan, percuma — tanpa akaun",
		hub_sub: "Ditulis untuk Malaysia: cut-off BMI Asia, denggi, puasa, dan PubMed dalam BM atau Inggeris.",
		hub_water: "Air",
		hub_water_desc: "Hidrasi tropika",
		hub_bmi: "BMI",
		hub_bmi_desc: "Cut-off Asia",
		hub_dengue: "Denggi",
		hub_dengue_desc: "Bila ke 999",
		hub_fasting: "Puasa",
		hub_fasting_desc: "Jagaan Ramadan",
		hub_micro: "Mikrobioma",
		hub_micro_desc: "Kesihatan usus",
		hub_nutrition: "Pemakanan",
		hub_nutrition_desc: "Panduan makanan",
		hub_guide: "Garis panduan",
		hub_guide_desc: "Sumber dipercayai",
		hub_research: "PubMed",
		hub_research_desc: "Cari",
		hub_cta: "Sedia untuk nasihat peribadi?",
		hub_cta_btn: "Tempah dengan Dr Kavesh",
		hub_edu: "Pendidikan sahaja — bukan diagnosis peribadi.",
		practice_title: "Nota amalan",
		practice_text: "Penjagaan maya sesuai apabila pemeriksaan fizikal tidak diperlukan. Ia bukan untuk kecemasan. Dr Kavesh mengamal di bawah panduan teleperubatan Majlis Perubatan Malaysia.",
		practice_note: "Bukan untuk kecemasan. Hubungi 999.",
		hours_title: "Waktu klinik minggu ini",
		hours_empty: "Mengikut temujanji · biasanya pagi hari bekerja, waktu KL.",
		hours_tz: "Semua waktu Asia/Kuala_Lumpur",
		footer_addr: "No. 1 Lorong Awan Jawa, Taman Yarl, 58200 Kuala Lumpur",
		auth_back: "Kembali ke laman klinik",
		auth_title_in: "Log masuk ke amalan",
		auth_title_up: "Daftar akaun pesakit",
		auth_sub: "Telekesihatan selamat · MMC 79582",
		auth_email: "Emel",
		auth_password: "Kata laluan",
		auth_signin: "Log masuk",
		auth_no_account: "Belum ada akaun?",
		auth_signup_link: "Daftar",
		auth_fullname: "Nama penuh",
		auth_signup_info: "Daftar akaun untuk menempah konsultasi video peribadi dengan Dr Kavesh Patmanathan (MMC 79582).",
		auth_signup_btn: "Daftar akaun",
		auth_have_account: "Sudah ada akaun?",
		auth_signin_link: "Log masuk",
		auth_or: "atau teruskan dengan",
		auth_clinician: "Saya klinisian yang menuntut amalan ini",
		auth_clinician_hint: "Hanya log masuk pertama yang belum dituntut boleh mengambil meja doktor. Pesakit biarkan ini tertutup.",
		auth_fill: "Sila lengkapkan semua ruangan.",
		tab_overview: "Ringkasan",
		tab_visits: "Lawatan",
		tab_book: "Tempah",
		tab_patients: "Pesakit",
		tab_hours: "Waktu",
		tab_docs: "Dokumen",
		tab_library: "Perpustakaan",
		tab_profile: "Profil",
		stat_visits: "Lawatan",
		stat_patients: "Pesakit",
		stat_pending: "Menunggu",
		stat_hours: "Slot terbuka / minggu",
		dash_hello: "Selamat sejahtera",
		dash_doctor: "Meja amalan",
		dash_patient: "Jagaan anda",
		no_appointments: "Tiada lawatan lagi.",
		book_first: "Tempah konsultasi pertama",
		book_title: "Minta lawatan",
		book_reason: "Sebab lawatan",
		book_reason_ph: "Susulan, gejala baru, semakan makmal…",
		book_history: "Sejarah / gejala ringkas",
		book_history_ph: "Tempoh, keterukan, ubat semasa, alahan…",
		book_consent: "Saya faham ini ialah konsultasi teleperubatan. Saya sahkan identiti dan bersetuju jagaan dijalankan dari jauh. Saya faham had jagaan maya.",
		book_submit: "Minta slot ini",
		book_pick: "Pilih slot tersedia (waktu KL)",
		book_none: "Tiada slot terbuka dalam dua minggu ini. Amalan akan menambah waktu tidak lama lagi.",
		book_need_doctor: "Meja klinisian belum dituntut. Sila semak semula sebentar lagi.",
		status_pending: "Menunggu",
		status_confirmed: "Disahkan",
		status_cancelled: "Dibatalkan",
		status_completed: "Selesai",
		join_call: "Sertai video",
		accept: "Terima",
		decline: "Tolak",
		notes: "Nota",
		upload: "Muat naik fail",
		delete: "Padam",
		complete: "Tanda selesai",
		empty_patients: "Tiada pesakit lagi — mereka muncul selepas tempahan pertama.",
		hours_add: "Tambah waktu",
		hours_day: "Hari",
		hours_start: "Mula",
		hours_end: "Tamat",
		hours_save: "Simpan slot",
		hours_remove: "Buang",
		hours_none: "Tiada waktu mingguan ditetapkan.",
		doc_title: "Studio kop surat",
		doc_type: "Jenis dokumen",
		doc_mc: "Sijil sakit (cuti sakit)",
		doc_referral: "Surat rujukan",
		doc_summary: "Ringkasan konsultasi",
		doc_mc_warning: "Panduan MMC: sijil sakit secara amnya tidak dikeluarkan semata-mata berasaskan telekonsultasi tanpa pemeriksaan fizikal yang sesuai di mana diperlukan secara klinikal.",
		doc_patient: "Maklumat pesakit",
		doc_name: "Nama penuh",
		doc_ic: "No. KP / pasport",
		doc_dob: "Tarikh lahir",
		doc_gender: "Jantina",
		doc_exam: "Tarikh konsultasi",
		doc_diagnosis: "Diagnosis",
		doc_rest_from: "Rehat dari",
		doc_rest_to: "Rehat hingga",
		doc_notes: "Nota tambahan",
		doc_ref_to: "Dirujuk kepada",
		doc_ref_reason: "Sebab rujukan",
		doc_urgency: "Keutamaan",
		doc_routine: "Biasa",
		doc_urgent: "Segera",
		doc_emergency: "Kecemasan",
		doc_complaint: "Aduan utama",
		doc_assess: "Penilaian",
		doc_plan: "Rancangan / nasihat",
		doc_sign: "Tandatangan dengan tetikus atau jari",
		doc_clear: "Padam tandatangan",
		doc_generate: "Jana pada kop surat",
		doc_cancel: "Batal",
		doc_only_doctor: "Hanya klinisian boleh mengeluarkan dokumen.",
		notes_title: "Nota konsultasi",
		notes_justification: "Mengapa teleperubatan sesuai",
		notes_consult: "Sejarah, penemuan, penilaian",
		notes_rx: "Preskripsi / nasihat",
		notes_ref: "Nota rujukan",
		notes_consent: "Keizinan didokumenkan",
		notes_identity: "Identiti disahkan",
		notes_save: "Simpan nota",
		lib_title: "Perpustakaan perubatan",
		lib_help: "Cari PubMed dalam BM atau Inggeris. Istilah seperti demam, denggi, kencing manis dipadankan automatik.",
		lib_ph: "demam denggi, kencing manis, darah tinggi…",
		lib_saved: "Disimpan untuk akaun ini",
		lib_empty: "Tiada artikel disimpan lagi.",
		lib_search: "Cari",
		searching: "Mencari di PubMed…",
		no_results: "Tiada hasil. Cuba demam, kencing manis, darah tinggi, denggi.",
		enter_search: "Sila masukkan kata carian.",
		search_expanded: "Istilah BM dikembang",
		profile_title: "Rekod anda",
		profile_save: "Simpan profil",
		profile_phone: "Telefon",
		profile_allergies: "Alahan",
		profile_meds: "Ubat semasa",
		role_doctor: "Klinisian",
		role_patient: "Pesakit",
		gender_select: "Pilih",
		gender_m: "Lelaki",
		gender_f: "Perempuan",
		gender_o: "Lain-lain",
		toast_welcome: "Selamat kembali.",
		toast_created: "Akaun dicipta. Anda boleh log masuk sekarang.",
		toast_booked: "Lawatan diminta. Menunggu pengesahan.",
		toast_accepted: "Lawatan disahkan. Bilik video sedia.",
		toast_declined: "Lawatan ditolak.",
		toast_saved: "Disimpan.",
		toast_uploaded: "Fail dilampirkan.",
		toast_claimed: "Meja amalan dituntut.",
		toast_hours: "Waktu dikemas kini.",
		toast_doc: "Kop surat dibuka — cetak atau simpan sebagai PDF.",
		toast_deleted: "Dibuang.",
		prep_title: "Bawa ke sesi",
		prep_1: "MyKad atau pasport, kelihatan pada kamera",
		prep_2: "Senarai ubat semasa dan alahan",
		prep_3: "Ujian darah atau pengimejan terkini, jika ini semakan keputusan",
		prep_4: "Bilik tenang dan telefon atau komputer tercas",
		bmi_title: "BMI — klasifikasi Asia",
		bmi_sub: "Cut-off WHO Western Pacific yang digunakan dalam amalan Malaysia, bukan ambang Barat 25/30.",
		bmi_h: "Tinggi (cm)",
		bmi_w: "Berat (kg)",
		bmi_calc: "Kira",
		bmi_note: "BMI ialah alat saringan, bukan diagnosis. Jisim otot, umur dan etnik mempengaruhi tafsiran. Bincang nombor anda di klinik.",
		hydra_title: "Hidrasi tropika",
		hydra_sub: "Julat permulaan untuk hari panas lembap di KL — bukan preskripsi.",
		hydra_w: "Berat (kg)",
		hydra_act: "Aktiviti hari ini",
		hydra_desk: "Kebanyakan dalaman / meja",
		hydra_mix: "Campuran, sedikit luar",
		hydra_out: "Luar berpanjangan / buruh",
		hydra_calc: "Anggar",
		hydra_note: "Tambah jika demam, cirit-birit, atau kerja luar semasa Ramadan. Dapatkan rawatan jika pening atau air kencing sangat gelap.",
		dengue_title: "Denggi — bila jagaan maya salah",
		dengue_p: "Malaysia masih endemik denggi. Jagaan maya boleh bincang pencegahan dan pemulihan ringan. Ia tidak boleh urus tanda amaran.",
		dengue_warn: "Tanda amaran — ke jabatan kecemasan sekarang",
		dengue_1: "Sakit perut teruk, muntah berterusan",
		dengue_2: "Pendarahan gusi, hidung, atau najis hitam",
		dengue_3: "Mengantuk, resah, atau pitam",
		dengue_4: "Pernafasan laju atau kulit sejuk lembap",
		fast_title: "Puasa & ubat jangka panjang",
		fast_p: "Semasa Ramadan, masa insulin, ubat darah tinggi dan tiroid sering perlukan rancangan — bukan tekaan. Tempah sesi sebelum bulan puasa jika anda ambil ubat tetap.",
		fast_1: "Jangan langkau dos insulin atau ubat jantung tanpa nasihat",
		fast_2: "Hidrasi pada sahur dan iftar; perhati pening",
		fast_3: "Pesakit hamil, rapuh, atau baru sakit harus bertanya sebelum berpuasa",
		nutri_1: "Sayur & buah — kepelbagaian hampir setiap hari",
		nutri_2: "Protein — ikan, telur, kekacang, daging tanpa lemak, alternatif tenusu",
		nutri_3: "Bijirin penuh & makanan berkanji — bahagian terukur",
		nutri_4: "Makanan ultra-proses & minuman bergula — hadkan",
		loading: "Memuatkan…",
		save: "Simpan",
		cancel: "Batal",
		confirm: "Sahkan",
		download: "Muat turun",
		file_cap: "Imej atau PDF, bawah 700 KB."
	}
};
var LanguageContext = (0, import_react.createContext)(null);
var KEY = "kaveshmed_lang";
function LanguageProvider({ children }) {
	const [lang, setLangState] = (0, import_react.useState)("en");
	(0, import_react.useEffect)(() => {
		const stored = localStorage.getItem(KEY);
		if (stored === "ms" || stored === "en") setLangState(stored);
	}, []);
	const setLang = (l) => {
		setLangState(l);
		localStorage.setItem(KEY, l);
		document.documentElement.lang = l === "ms" ? "ms" : "en";
	};
	const value = (0, import_react.useMemo)(() => ({
		lang,
		setLang,
		t: (key) => DICT[lang][key] ?? DICT.en[key] ?? key
	}), [lang]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LanguageContext.Provider, {
		value,
		children
	});
}
function useI18n() {
	const ctx = (0, import_react.useContext)(LanguageContext);
	if (!ctx) throw new Error("useI18n must be used within LanguageProvider");
	return ctx;
}
var styles_default = "/assets/styles-CrOnihPA.css";
var Route$4 = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "KaveshMed — Dr Kavesh Patmanathan Virtual Clinic" },
			{
				name: "description",
				content: "Personal telehealth with Dr Kavesh Patmanathan (MMC 79582) — video consults, prescriptions, referrals and medical certificates in Kuala Lumpur."
			},
			{
				name: "theme-color",
				content: "#164F42"
			}
		],
		links: [
			{
				rel: "icon",
				type: "image/svg+xml",
				href: "/favicon.svg"
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "manifest",
				href: "/__grok/manifest.webmanifest"
			},
			{
				rel: "apple-touch-icon",
				href: "/__grok/icon-180.png"
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,400;6..72,500;6..72,600;6..72,700&family=Sora:wght@400;500;600;700&display=swap"
			}
		]
	}),
	component: RootDocument
});
function RootDocument() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		className: "antialiased",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", {
			className: "bg-canvas text-ink",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PreviewHostBridge, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LanguageProvider, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, {
					position: "top-right",
					richColors: true,
					closeButton: true
				})] }) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})
			]
		})]
	});
}
var $$splitComponentImporter$2 = () => import("./routes-BLUUwAvu.mjs");
var Route$3 = createFileRoute("/")({ component: lazyRouteComponent($$splitComponentImporter$2, "component") });
var $$splitComponentImporter$1 = () => import("./clinic-satWWh8z.mjs");
var Route$2 = createFileRoute("/clinic")({ component: lazyRouteComponent($$splitComponentImporter$1, "component") });
var $$splitComponentImporter = () => import("./login-BV2NlZIC.mjs");
var Route$1 = createFileRoute("/login")({ component: lazyRouteComponent($$splitComponentImporter, "component") });
var Route = createFileRoute("/api/auth/$")({ server: { handlers: {
	GET: ({ request }) => auth.handler(request),
	POST: ({ request }) => auth.handler(request)
} } });
var rootRouteChildren = {
	IndexRoute: Route$3.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$4
	}),
	ClinicRoute: Route$2.update({
		id: "/clinic",
		path: "/clinic",
		getParentRoute: () => Route$4
	}),
	LoginRoute: Route$1.update({
		id: "/login",
		path: "/login",
		getParentRoute: () => Route$4
	}),
	ApiAuthSplatRoute: Route.update({
		id: "/api/auth/$",
		path: "/api/auth/$",
		getParentRoute: () => Route$4
	})
};
var routeTree = Route$4._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
function getRouter() {
	return createRouter({
		routeTree,
		defaultErrorComponent: AppErrorComponent
	});
}
//#endregion
export { useI18n as n, router_exports as t };
