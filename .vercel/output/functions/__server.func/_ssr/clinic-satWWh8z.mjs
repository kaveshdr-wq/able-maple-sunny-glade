import { o as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as DOCTOR, t as DAYS } from "./clinic-WDVtwV7J.mjs";
import { C as Check, f as Plus, g as Library, i as Upload, m as NotebookPen, n as Video, o as Trash2, r as UserRound, s as Stethoscope, t as X, w as Calendar, x as Clock, y as FileText } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { n as useI18n } from "./router-FoKOy1jh.mjs";
import { A as saveNotes, C as listAvailability, D as recordDocument, E as listPatients, F as uploadFile, I as useCurrentUserState, M as setAppointmentStatus, N as updateArticleNote, O as removeAvailability, P as updateProfile, S as listAppointments, T as listOpenSlots, a as RedirectToSignIn, b as getStats, c as addAvailability, d as cn, f as deleteAppointment, g as formatKlDateTime, h as formatBytes, i as Label, j as searchPubmed, k as saveArticle, l as bookAppointment, m as deleteFile, o as SiteFooter, p as deleteArticle, r as Input, s as SiteHeader, t as Button, u as claimClinician, v as getFile, w as listLibrary, x as initials, y as getMe } from "./site-chrome-CNlrtazK.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/clinic-satWWh8z.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Textarea({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
		className: cn("min-h-24 w-full rounded-md border border-line bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/80", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/35", className),
		...props
	});
}
function Badge({ className, tone = "muted", children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-medium tracking-wide", {
			muted: "bg-soft text-muted",
			ok: "bg-ok/10 text-ok",
			warn: "bg-warn/10 text-warn",
			danger: "bg-danger/10 text-danger",
			primary: "bg-primary/10 text-primary"
		}[tone], className),
		children
	});
}
function fmt(d) {
	if (!d) return "—";
	const date = new Date(d);
	if (Number.isNaN(date.getTime())) return d;
	return date.toLocaleDateString("en-GB", {
		day: "2-digit",
		month: "short",
		year: "numeric"
	});
}
function openLetterhead(data) {
	const titles = {
		mc: "MEDICAL CERTIFICATE",
		referral: "REFERRAL LETTER",
		summary: "CONSULTATION SUMMARY"
	};
	const subtitles = {
		mc: "Certificate of Fitness for Work / Sick Leave",
		referral: "Referral for Specialist / Further Care",
		summary: "Clinical Summary for Patient Records"
	};
	let body = "";
	if (data.type === "mc") body = `
      <div class="section"><div class="section-title">Patient</div>
        <div class="row"><span class="label">Name</span><span class="value">${esc(data.name)}</span></div>
        <div class="row"><span class="label">IC / Passport</span><span class="value">${esc(data.ic)}</span></div>
        <div class="row"><span class="label">Date of birth</span><span class="value">${esc(data.dob) || "—"}</span></div>
        <div class="row"><span class="label">Gender</span><span class="value">${esc(data.gender) || "—"}</span></div>
        <div class="row"><span class="label">Consultation date</span><span class="value">${fmt(data.dateOfExam)}</span></div>
      </div>
      <div class="section"><div class="section-title">Findings</div>
        <div class="box"><strong>Diagnosis.</strong> ${esc(data.diagnosis)}</div>
        <p class="rest">Recommended rest: ${fmt(data.restFrom)} — ${fmt(data.restTo)}</p>
      </div>
      <div class="section"><div class="section-title">Notes</div><p class="notes">${esc(data.notes) || "None"}</p></div>`;
	else if (data.type === "referral") body = `
      <div class="section"><div class="section-title">Patient</div>
        <div class="row"><span class="label">Name</span><span class="value">${esc(data.name)}</span></div>
        <div class="row"><span class="label">IC / Passport</span><span class="value">${esc(data.ic)}</span></div>
        <div class="row"><span class="label">Consultation date</span><span class="value">${fmt(data.dateOfExam)}</span></div>
      </div>
      <div class="section"><div class="section-title">Referral</div>
        <div class="row"><span class="label">To</span><span class="value">${esc(data.refTo)}</span></div>
        <div class="row"><span class="label">Urgency</span><span class="value">${esc(data.refUrgency)}</span></div>
        <div class="box"><strong>Reason.</strong> ${esc(data.refReason)}</div>
      </div>`;
	else body = `
      <div class="section"><div class="section-title">Patient</div>
        <div class="row"><span class="label">Name</span><span class="value">${esc(data.name)}</span></div>
        <div class="row"><span class="label">IC / Passport</span><span class="value">${esc(data.ic)}</span></div>
        <div class="row"><span class="label">Consultation date</span><span class="value">${fmt(data.dateOfExam)}</span></div>
      </div>
      <div class="section"><div class="section-title">Summary</div>
        <p class="notes"><strong>Presenting complaint.</strong><br>${esc(data.sumComplaint) || "—"}</p>
        <p class="notes"><strong>Assessment.</strong><br>${esc(data.sumAssessment) || "—"}</p>
        <p class="notes"><strong>Plan.</strong><br>${esc(data.sumPlan) || "—"}</p>
      </div>`;
	const disclaimers = {
		mc: `This medical certificate is issued following clinical assessment and is valid for the stated period only.
      <strong>MMC guidance:</strong> medical sick certificates are generally not issued solely on the basis of teleconsultation without an appropriate prior physical examination where clinically required.`,
		referral: `This referral is based on clinical assessment. It does not guarantee an appointment at the receiving facility. Confidential — intended for the named recipient only.`,
		summary: `This summary is for the patient's records and continuity of care. Virtual consultations have inherent limitations; in-person assessment may be required.`
	};
	const sig = data.signature ? `<img src="${data.signature}" alt="Signature" style="max-height:70px;max-width:200px;display:block;margin-bottom:4px">` : `<div style="height:48px;border-bottom:1px solid #1b1712;width:180px;margin-bottom:4px"></div>`;
	const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${titles[data.type]} — ${esc(data.name)}</title>
<style>
  @import url('https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,500;6..72,600&family=Sora:wght@400;500;600&display=swap');
  *{box-sizing:border-box;margin:0;padding:0}
  body{font-family:Sora,system-ui,sans-serif;background:#f2eee4;color:#1b1712;padding:32px}
  .sheet{max-width:720px;margin:0 auto;background:#faf8f3;border:1px solid #d8d0c2;position:relative;overflow:hidden}
  .bar{height:6px;background:#164f42}
  .brand{display:flex;justify-content:space-between;padding:28px 40px 16px;border-bottom:1px solid #d8d0c2}
  .brand h1{font-family:Newsreader,Georgia,serif;font-size:28px;font-weight:600}
  .tag{font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:#6e675c;margin-top:4px}
  .right{text-align:right;font-size:11px;color:#6e675c;line-height:1.55}
  .right strong{color:#1b1712;font-size:12px}
  .doc-title{text-align:center;padding:28px 40px 8px}
  .doc-title h2{font-family:Newsreader,Georgia,serif;font-size:20px;letter-spacing:.18em}
  .sub{font-size:12px;color:#6e675c;margin-top:6px}
  .content{padding:8px 40px 32px}
  .section{margin:18px 0}
  .section-title{font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:#164f42;font-weight:600;border-bottom:1px solid #d8d0c2;padding-bottom:4px;margin-bottom:10px}
  .row{display:flex;margin-bottom:6px;font-size:13.5px}
  .label{width:160px;color:#6e675c;flex-shrink:0}
  .value{font-weight:600}
  .box{background:#eef4f1;padding:12px 16px;border-left:3px solid #164f42;margin:10px 0;font-size:14px}
  .notes,.rest{font-size:13.5px;line-height:1.55;white-space:pre-wrap;margin-top:8px}
  .foot{display:flex;justify-content:space-between;align-items:flex-end;margin-top:28px;padding-top:18px;border-top:1px solid #d8d0c2}
  .disclaimer{margin-top:22px;padding:14px;background:#f2eee4;font-size:10.5px;color:#6e675c;line-height:1.55}
  .wm{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%) rotate(-28deg);font-size:72px;color:rgba(22,79,66,.05);font-weight:700;font-family:Newsreader,serif;pointer-events:none;letter-spacing:4px}
  .actions{text-align:center;margin-top:20px}
  .actions button{padding:12px 22px;border:0;border-radius:999px;font:600 14px Sora,sans-serif;cursor:pointer;margin:0 6px}
  .print{background:#164f42;color:#f4f0e6}
  .close{background:#1b1712;color:#f4f0e6}
  @media print{body{padding:0;background:#fff}.actions{display:none}.sheet{border:none}}
</style></head><body>
<div class="sheet">
  <div class="bar"></div>
  <div class="wm">KAVESHMED</div>
  <div class="brand">
    <div><h1>KaveshMed</h1><div class="tag">Personal virtual clinic</div></div>
    <div class="right"><strong>${DOCTOR.fullName}</strong><br>MMC Full Registration No. ${DOCTOR.mmcNo}<br>${DOCTOR.qualification}<br>${DOCTOR.address}</div>
  </div>
  <div class="doc-title"><h2>${titles[data.type]}</h2><div class="sub">${subtitles[data.type]}</div></div>
  <div class="content">
    ${body}
    <div class="foot">
      <div class="sub">Issued ${fmt((/* @__PURE__ */ new Date()).toISOString())}</div>
      <div style="text-align:right">${sig}
        <div style="font-weight:700;font-size:14px">${DOCTOR.fullName}</div>
        <div class="sub">MMC ${DOCTOR.mmcNo}</div>
      </div>
    </div>
    <div class="disclaimer">${disclaimers[data.type]}</div>
  </div>
</div>
<div class="actions">
  <button class="print" onclick="window.print()">Print / Save PDF</button>
</div>
</body></html>`;
	const win = window.open("", "_blank", "width=820,height=720,scrollbars=yes");
	if (!win) throw new Error("Please allow pop-ups to view the document");
	win.document.write(html);
	win.document.close();
}
function esc(s) {
	const amp = String.fromCharCode(38);
	return s.replaceAll("&", `${amp}amp;`).replaceAll("<", `${amp}lt;`).replaceAll(">", `${amp}gt;`).replaceAll("\"", `${amp}quot;`);
}
function ClinicApp() {
	const { user, isPending } = useCurrentUserState();
	const { t, lang } = useI18n();
	const [profile, setProfile] = (0, import_react.useState)(null);
	const [isDoctor, setIsDoctor] = (0, import_react.useState)(false);
	const [tab, setTab] = (0, import_react.useState)("overview");
	const [loading, setLoading] = (0, import_react.useState)(true);
	(0, import_react.useEffect)(() => {
		if (isPending || !user) return;
		let cancelled = false;
		(async () => {
			try {
				const me = await getMe();
				if (cancelled) return;
				setProfile(me.profile);
				setIsDoctor(me.isDoctor);
			} catch (e) {
				toast.error(e instanceof Error ? e.message : "Could not load profile");
			} finally {
				if (!cancelled) setLoading(false);
			}
		})();
		return () => {
			cancelled = true;
		};
	}, [user, isPending]);
	if (isPending || loading) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-canvas",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteHeader, { solid: true }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mx-auto max-w-6xl px-4 py-16 text-sm text-muted",
			children: t("loading")
		})]
	});
	if (!user) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RedirectToSignIn, {});
	const visible = [
		{
			id: "overview",
			label: t("tab_overview"),
			icon: Stethoscope
		},
		{
			id: "visits",
			label: t("tab_visits"),
			icon: Calendar
		},
		{
			id: "book",
			label: t("tab_book"),
			icon: Clock,
			patient: true
		},
		{
			id: "patients",
			label: t("tab_patients"),
			icon: UserRound,
			doctor: true
		},
		{
			id: "hours",
			label: t("tab_hours"),
			icon: Clock,
			doctor: true
		},
		{
			id: "docs",
			label: t("tab_docs"),
			icon: FileText,
			doctor: true
		},
		{
			id: "library",
			label: t("tab_library"),
			icon: Library
		},
		{
			id: "profile",
			label: t("tab_profile"),
			icon: UserRound
		}
	].filter((tb) => {
		if (tb.doctor && !isDoctor) return false;
		if (tb.patient && isDoctor) return false;
		return true;
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-canvas",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteHeader, { solid: true }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "mx-auto max-w-6xl px-4 py-8 sm:px-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-end justify-between gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] font-semibold tracking-[0.2em] text-primary uppercase",
							children: isDoctor ? t("dash_doctor") : t("dash_patient")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
							className: "mt-1 font-display text-3xl font-medium",
							children: [
								t("dash_hello"),
								", ",
								profile?.full_name || user.displayName || "there"
							]
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
							tone: isDoctor ? "primary" : "muted",
							children: isDoctor ? t("role_doctor") : t("role_patient")
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-6 flex gap-2 overflow-x-auto pb-1",
						children: visible.map((tb) => {
							const Icon = tb.icon;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setTab(tb.id),
								className: cn("inline-flex h-10 shrink-0 items-center gap-2 rounded-full border px-4 text-sm", tab === tb.id ? "border-primary bg-primary text-primary-fg" : "border-line bg-surface text-muted hover:text-ink"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-3.5" }), tb.label]
							}, tb.id);
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-8",
						children: [
							tab === "overview" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Overview, {
								isDoctor,
								onBook: () => setTab("book"),
								onVisits: () => setTab("visits")
							}),
							tab === "visits" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Visits, {
								isDoctor,
								lang
							}),
							tab === "book" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookPanel, {}),
							tab === "patients" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PatientsPanel, {}),
							tab === "hours" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HoursPanel, {}),
							tab === "docs" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DocsPanel, {}),
							tab === "library" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LibraryPanel, {}),
							tab === "profile" && profile && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProfilePanel, {
								profile,
								onSaved: (p) => {
									setProfile(p);
									setIsDoctor(p.role === "doctor");
								}
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFooter, {})
		]
	});
}
function Overview({ isDoctor, onBook, onVisits }) {
	const { t } = useI18n();
	const [stats, setStats] = (0, import_react.useState)({
		visits: 0,
		patients: 0,
		pending: 0,
		hours: 0
	});
	(0, import_react.useEffect)(() => {
		getStats().then(setStats).catch(() => void 0);
	}, []);
	const cards = isDoctor ? [
		[t("stat_visits"), stats.visits],
		[t("stat_patients"), stats.patients],
		[t("stat_pending"), stats.pending],
		[t("stat_hours"), stats.hours]
	] : [[t("stat_visits"), stats.visits], [t("stat_pending"), stats.pending]];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-3 sm:grid-cols-2 lg:grid-cols-4",
			children: cards.map(([label, n]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-xl border border-line bg-surface p-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-display text-3xl tabular-nums",
					children: n
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-xs text-muted",
					children: label
				})]
			}, label))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-6 rounded-xl border border-line bg-surface p-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-display text-xl",
					children: DOCTOR.fullName
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-1 text-sm text-muted",
					children: [
						"MMC ",
						DOCTOR.mmcNo,
						" · ",
						DOCTOR.qualification
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-3 text-sm",
					children: [
						DOCTOR.specialty,
						" · ",
						DOCTOR.place
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-5 flex flex-wrap gap-2",
					children: [!isDoctor && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: onBook,
						children: t("tab_book")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "outline",
						onClick: onVisits,
						children: t("tab_visits")
					})]
				})
			]
		}),
		!isDoctor && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-6 rounded-xl bg-soft p-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm font-medium",
				children: t("prep_title")
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
				className: "mt-3 space-y-1.5 text-sm text-muted",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: t("prep_1") }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: t("prep_2") }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: t("prep_3") }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: t("prep_4") })
				]
			})]
		})
	] });
}
function statusTone(s) {
	if (s === "confirmed") return "ok";
	if (s === "pending") return "warn";
	if (s === "cancelled") return "danger";
	if (s === "completed") return "primary";
	return "muted";
}
function Visits({ isDoctor, lang }) {
	const { t } = useI18n();
	const [rows, setRows] = (0, import_react.useState)([]);
	const [notesFor, setNotesFor] = (0, import_react.useState)(null);
	async function reload() {
		const list = await listAppointments();
		setRows(list);
	}
	(0, import_react.useEffect)(() => {
		reload().catch((e) => toast.error(e.message));
	}, []);
	async function onUpload(id) {
		const input = document.createElement("input");
		input.type = "file";
		input.accept = "image/*,.pdf,.txt";
		input.onchange = async () => {
			const file = input.files?.[0];
			if (!file) return;
			if (file.size > 7e5) {
				toast.error("Keep files under 700 KB.");
				return;
			}
			const content = await fileToDataUrl(file);
			try {
				await uploadFile({ data: {
					appointmentId: id,
					fileName: file.name,
					fileType: file.type,
					content
				} });
				toast.success(t("toast_uploaded"));
				await reload();
			} catch (e) {
				toast.error(e instanceof Error ? e.message : "Upload failed");
			}
		};
		input.click();
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3",
		children: [
			rows.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-xl border border-dashed border-line p-10 text-center text-sm text-muted",
				children: t("no_appointments")
			}),
			rows.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "rounded-xl border border-line bg-surface p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-start justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-medium",
							children: a.other_name || (isDoctor ? "Patient" : DOCTOR.shortName)
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 text-sm text-muted",
							children: [
								formatKlDateTime(a.scheduled_at, lang),
								" · ",
								a.reason || "General consultation"
							]
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
							tone: statusTone(a.status),
							children: a.status === "pending" ? t("status_pending") : a.status === "confirmed" ? t("status_confirmed") : a.status === "cancelled" ? t("status_cancelled") : t("status_completed")
						})]
					}),
					a.files?.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-3 space-y-1 text-sm",
						children: a.files.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex items-center gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "text-primary underline-offset-2 hover:underline",
									onClick: async () => {
										const file = await getFile({ data: f.id });
										if (!file.content) return;
										const aTag = document.createElement("a");
										aTag.href = file.content;
										aTag.download = file.fileName;
										aTag.click();
									},
									children: f.file_name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs text-muted",
									children: formatBytes(f.file_size ?? 0)
								}),
								isDoctor && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "text-danger",
									onClick: async () => {
										await deleteFile({ data: f.id });
										await reload();
									},
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-3.5" })
								})
							]
						}, f.id))
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 flex flex-wrap gap-2",
						children: [
							isDoctor && a.status === "pending" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								size: "sm",
								onClick: async () => {
									await setAppointmentStatus({ data: {
										id: a.id,
										status: "confirmed"
									} });
									toast.success(t("toast_accepted"));
									await reload();
								},
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-3.5" }),
									" ",
									t("accept")
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								size: "sm",
								variant: "outline",
								onClick: async () => {
									await setAppointmentStatus({ data: {
										id: a.id,
										status: "cancelled"
									} });
									toast.success(t("toast_declined"));
									await reload();
								},
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-3.5" }),
									" ",
									t("decline")
								]
							})] }),
							a.status === "confirmed" && a.meeting_link && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								asChild: true,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: a.meeting_link,
									target: "_blank",
									rel: "noreferrer",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Video, { className: "size-3.5" }),
										" ",
										t("join_call")
									]
								})
							}),
							isDoctor && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								size: "sm",
								variant: "outline",
								onClick: () => setNotesFor(a),
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NotebookPen, { className: "size-3.5" }),
									" ",
									t("notes")
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								size: "sm",
								variant: "outline",
								onClick: () => void onUpload(a.id),
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "size-3.5" }),
									" ",
									t("upload")
								]
							}),
							isDoctor && a.status === "confirmed" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								variant: "ghost",
								onClick: async () => {
									await setAppointmentStatus({ data: {
										id: a.id,
										status: "completed"
									} });
									await reload();
								},
								children: t("complete")
							}),
							(isDoctor || a.status === "pending") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								variant: "ghost",
								onClick: async () => {
									if (!confirm(t("delete") + "?")) return;
									await deleteAppointment({ data: a.id });
									toast.success(t("toast_deleted"));
									await reload();
								},
								children: t("delete")
							})
						]
					})
				]
			}, a.id)),
			notesFor && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NotesDialog, {
				appt: notesFor,
				onClose: () => setNotesFor(null),
				onSaved: async () => {
					setNotesFor(null);
					await reload();
				}
			})
		]
	});
}
function NotesDialog({ appt, onClose, onSaved }) {
	const { t } = useI18n();
	const [just, setJust] = (0, import_react.useState)(appt.clinical_justification ?? "");
	const [notes, setNotes] = (0, import_react.useState)(appt.consultation_notes ?? "");
	const [rx, setRx] = (0, import_react.useState)(appt.prescription ?? "");
	const [ref, setRef] = (0, import_react.useState)(appt.referral_notes ?? "");
	const [consent, setConsent] = (0, import_react.useState)(!!appt.consent_given);
	const [ident, setIdent] = (0, import_react.useState)(!!appt.identity_confirmed);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 grid place-items-center bg-ink/40 p-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl border border-line bg-surface p-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "font-display text-2xl",
					children: t("notes_title")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: t("notes_justification") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
							value: just,
							onChange: (e) => setJust(e.target.value)
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: t("notes_consult") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
							value: notes,
							onChange: (e) => setNotes(e.target.value)
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: t("notes_rx") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
							value: rx,
							onChange: (e) => setRx(e.target.value)
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: t("notes_ref") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
							value: ref,
							onChange: (e) => setRef(e.target.value)
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex items-center gap-2 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "checkbox",
								checked: consent,
								onChange: (e) => setConsent(e.target.checked)
							}), t("notes_consent")]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex items-center gap-2 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "checkbox",
								checked: ident,
								onChange: (e) => setIdent(e.target.checked)
							}), t("notes_identity")]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-5 flex justify-end gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "outline",
						onClick: onClose,
						children: t("cancel")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: async () => {
							await saveNotes({ data: {
								id: appt.id,
								clinical_justification: just,
								consultation_notes: notes,
								prescription: rx,
								referral_notes: ref,
								consent_given: consent,
								identity_confirmed: ident
							} });
							toast.success(t("toast_saved"));
							onSaved();
						},
						children: t("notes_save")
					})]
				})
			]
		})
	});
}
function BookPanel() {
	const { t, lang } = useI18n();
	const [slots, setSlots] = (0, import_react.useState)([]);
	const [hasDoctor, setHasDoctor] = (0, import_react.useState)(true);
	const [picked, setPicked] = (0, import_react.useState)("");
	const [reason, setReason] = (0, import_react.useState)("");
	const [history, setHistory] = (0, import_react.useState)("");
	const [consent, setConsent] = (0, import_react.useState)(false);
	const [busy, setBusy] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		listOpenSlots().then((r) => {
			setHasDoctor(!!r.doctor);
			setSlots(r.slots);
		}).catch((e) => toast.error(e.message));
	}, []);
	const grouped = (0, import_react.useMemo)(() => {
		const map = /* @__PURE__ */ new Map();
		for (const s of slots) {
			const list = map.get(s.day) ?? [];
			list.push(s);
			map.set(s.day, list);
		}
		return [...map.entries()];
	}, [slots]);
	if (!hasDoctor) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-sm text-muted",
		children: t("book_need_doctor")
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-6 lg:grid-cols-[1.1fr_0.9fr]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "rounded-xl border border-line bg-surface p-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "font-display text-2xl",
					children: t("book_pick")
				}),
				grouped.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-sm text-muted",
					children: t("book_none")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4 max-h-[28rem] space-y-4 overflow-y-auto pr-1",
					children: grouped.map(([day, list]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-medium tracking-wide text-muted uppercase",
						children: day
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-2 flex flex-wrap gap-2",
						children: list.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setPicked(s.iso),
							className: cn("rounded-full border px-3 py-1.5 text-xs tabular-nums", picked === s.iso ? "border-primary bg-primary text-primary-fg" : "border-line hover:border-primary/40"),
							children: s.label
						}, s.iso))
					})] }, day))
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "rounded-xl border border-line bg-surface p-5",
			onSubmit: async (e) => {
				e.preventDefault();
				setBusy(true);
				try {
					await bookAppointment({ data: {
						scheduledAt: picked,
						reason,
						history,
						consent
					} });
					toast.success(t("toast_booked"));
					setPicked("");
					setReason("");
					setHistory("");
					setConsent(false);
					const r = await listOpenSlots();
					setSlots(r.slots);
				} catch (err) {
					toast.error(err instanceof Error ? err.message : "Could not book");
				} finally {
					setBusy(false);
				}
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "font-display text-2xl",
					children: t("book_title")
				}),
				picked && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-primary",
					children: formatKlDateTime(picked, lang)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: t("book_reason") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						value: reason,
						onChange: (e) => setReason(e.target.value),
						placeholder: t("book_reason_ph"),
						required: true
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: t("book_history") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
						value: history,
						onChange: (e) => setHistory(e.target.value),
						placeholder: t("book_history_ph")
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "mt-4 flex items-start gap-2 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "checkbox",
						className: "mt-1",
						checked: consent,
						onChange: (e) => setConsent(e.target.checked),
						required: true
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("book_consent") })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					className: "mt-5 w-full",
					disabled: busy || !picked || !consent,
					children: t("book_submit")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-xs text-muted",
					children: t("hours_tz")
				})
			]
		})]
	});
}
function PatientsPanel() {
	const { t } = useI18n();
	const [rows, setRows] = (0, import_react.useState)([]);
	(0, import_react.useEffect)(() => {
		listPatients().then(setRows).catch((e) => toast.error(e.message));
	}, []);
	if (!rows.length) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-sm text-muted",
		children: t("empty_patients")
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "space-y-2",
		children: rows.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex items-center justify-between rounded-xl border border-line bg-surface px-4 py-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "grid size-10 place-items-center rounded-full bg-soft text-sm font-medium",
					children: initials(p.full_name)
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-medium",
					children: p.full_name || "Patient"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs text-muted",
					children: [p.visits, " visits"]
				})] })]
			})
		}, p.user_id))
	});
}
function HoursPanel() {
	const { t, lang } = useI18n();
	const [rows, setRows] = (0, import_react.useState)([]);
	const [day, setDay] = (0, import_react.useState)(1);
	const [start, setStart] = (0, import_react.useState)("09:00");
	const [end, setEnd] = (0, import_react.useState)("17:00");
	async function reload() {
		setRows(await listAvailability());
	}
	(0, import_react.useEffect)(() => {
		reload().catch((e) => toast.error(e.message));
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-6 lg:grid-cols-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "rounded-xl border border-line bg-surface p-5",
			onSubmit: async (e) => {
				e.preventDefault();
				await addAvailability({ data: {
					day,
					start,
					end
				} });
				toast.success(t("toast_hours"));
				await reload();
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "font-display text-2xl",
					children: t("hours_add")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: t("hours_day") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
						className: "h-11 w-full rounded-md border border-line bg-surface px-3 text-sm",
						value: day,
						onChange: (e) => setDay(Number(e.target.value)),
						children: DAYS.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: d.i,
							children: lang === "ms" ? d.ms : d.en
						}, d.i))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 grid grid-cols-2 gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: t("hours_start") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						type: "time",
						value: start,
						onChange: (e) => setStart(e.target.value)
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: t("hours_end") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						type: "time",
						value: end,
						onChange: (e) => setEnd(e.target.value)
					})] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					className: "mt-4",
					type: "submit",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }),
						" ",
						t("hours_save")
					]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [rows.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted",
			children: t("hours_none")
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "space-y-2",
			children: rows.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between rounded-xl border border-line bg-surface px-4 py-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm",
					children: [
						lang === "ms" ? DAYS[Number(r.day_of_week)].ms : DAYS[Number(r.day_of_week)].en,
						" · ",
						r.start_time,
						"–",
						r.end_time
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					size: "sm",
					variant: "ghost",
					onClick: async () => {
						await removeAvailability({ data: r.id });
						await reload();
					},
					children: t("hours_remove")
				})]
			}, r.id))
		})] })]
	});
}
function DocsPanel() {
	const { t } = useI18n();
	const canvasRef = (0, import_react.useRef)(null);
	const [drawing, setDrawing] = (0, import_react.useState)(false);
	const [sig, setSig] = (0, import_react.useState)("");
	const [form, setForm] = (0, import_react.useState)({
		type: "mc",
		name: "",
		ic: "",
		dob: "",
		gender: "",
		dateOfExam: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10),
		diagnosis: "",
		restFrom: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10),
		restTo: "",
		notes: "",
		refTo: "",
		refReason: "",
		refUrgency: "Routine",
		sumComplaint: "",
		sumAssessment: "",
		sumPlan: "",
		signature: ""
	});
	(0, import_react.useEffect)(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;
		const ctx = canvas.getContext("2d");
		if (!ctx) return;
		ctx.fillStyle = "#faf8f3";
		ctx.fillRect(0, 0, canvas.width, canvas.height);
	}, []);
	function pos(e) {
		const r = canvasRef.current.getBoundingClientRect();
		const t = "touches" in e ? e.touches[0] : e;
		return {
			x: t.clientX - r.left,
			y: t.clientY - r.top
		};
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		className: "rounded-xl border border-line bg-surface p-5",
		onSubmit: async (e) => {
			e.preventDefault();
			if (!form.name || !form.ic || !form.dateOfExam) {
				toast.error("Patient name, IC and date are required.");
				return;
			}
			if (form.type === "mc" && (!form.diagnosis || !form.restFrom || !form.restTo)) {
				toast.error("MC requires diagnosis and rest period.");
				return;
			}
			if (form.type === "referral" && (!form.refTo || !form.refReason)) {
				toast.error("Referral requires specialist and reason.");
				return;
			}
			const payload = {
				...form,
				signature: sig
			};
			openLetterhead(payload);
			await recordDocument({ data: {
				docType: form.type,
				patientName: form.name,
				payload: JSON.stringify(payload)
			} });
			toast.success(t("toast_doc"));
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "font-display text-2xl",
				children: t("doc_title")
			}),
			form.type === "mc" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-warn",
				children: t("doc_mc_warning")
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: t("doc_type") }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
					className: "h-11 w-full rounded-md border border-line bg-canvas px-3 text-sm",
					value: form.type,
					onChange: (e) => setForm({
						...form,
						type: e.target.value
					}),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "mc",
							children: t("doc_mc")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "referral",
							children: t("doc_referral")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "summary",
							children: t("doc_summary")
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 grid gap-3 sm:grid-cols-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: t("doc_name") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						value: form.name,
						onChange: (e) => setForm({
							...form,
							name: e.target.value
						}),
						required: true
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: t("doc_ic") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						value: form.ic,
						onChange: (e) => setForm({
							...form,
							ic: e.target.value
						}),
						required: true
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: t("doc_dob") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						value: form.dob,
						onChange: (e) => setForm({
							...form,
							dob: e.target.value
						})
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: t("doc_gender") }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						className: "h-11 w-full rounded-md border border-line bg-canvas px-3 text-sm",
						value: form.gender,
						onChange: (e) => setForm({
							...form,
							gender: e.target.value
						}),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "",
								children: t("gender_select")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "Male",
								children: t("gender_m")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "Female",
								children: t("gender_f")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "Other",
								children: t("gender_o")
							})
						]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: t("doc_exam") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						type: "date",
						value: form.dateOfExam,
						onChange: (e) => setForm({
							...form,
							dateOfExam: e.target.value
						})
					})] })
				]
			}),
			form.type === "mc" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 space-y-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: t("doc_diagnosis") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
						value: form.diagnosis,
						onChange: (e) => setForm({
							...form,
							diagnosis: e.target.value
						})
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: t("doc_rest_from") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							type: "date",
							value: form.restFrom,
							onChange: (e) => setForm({
								...form,
								restFrom: e.target.value
							})
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: t("doc_rest_to") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							type: "date",
							value: form.restTo,
							onChange: (e) => setForm({
								...form,
								restTo: e.target.value
							})
						})] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: t("doc_notes") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
						value: form.notes,
						onChange: (e) => setForm({
							...form,
							notes: e.target.value
						})
					})] })
				]
			}),
			form.type === "referral" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 space-y-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: t("doc_ref_to") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						value: form.refTo,
						onChange: (e) => setForm({
							...form,
							refTo: e.target.value
						})
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: t("doc_ref_reason") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
						value: form.refReason,
						onChange: (e) => setForm({
							...form,
							refReason: e.target.value
						})
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: t("doc_urgency") }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						className: "h-11 w-full rounded-md border border-line bg-canvas px-3 text-sm",
						value: form.refUrgency,
						onChange: (e) => setForm({
							...form,
							refUrgency: e.target.value
						}),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: t("doc_routine") }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: t("doc_urgent") }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: t("doc_emergency") })
						]
					})] })
				]
			}),
			form.type === "summary" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 space-y-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: t("doc_complaint") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
						value: form.sumComplaint,
						onChange: (e) => setForm({
							...form,
							sumComplaint: e.target.value
						})
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: t("doc_assess") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
						value: form.sumAssessment,
						onChange: (e) => setForm({
							...form,
							sumAssessment: e.target.value
						})
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: t("doc_plan") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
						value: form.sumPlan,
						onChange: (e) => setForm({
							...form,
							sumPlan: e.target.value
						})
					})] })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: t("doc_sign") }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
						ref: canvasRef,
						width: 500,
						height: 140,
						className: "w-full max-w-lg touch-none rounded-md border border-line bg-canvas",
						onMouseDown: (e) => {
							setDrawing(true);
							const ctx = canvasRef.current.getContext("2d");
							const p = pos(e);
							ctx.beginPath();
							ctx.moveTo(p.x, p.y);
						},
						onMouseMove: (e) => {
							if (!drawing) return;
							const ctx = canvasRef.current.getContext("2d");
							const p = pos(e);
							ctx.strokeStyle = "#1b1712";
							ctx.lineWidth = 2;
							ctx.lineCap = "round";
							ctx.lineTo(p.x, p.y);
							ctx.stroke();
						},
						onMouseUp: () => {
							setDrawing(false);
							setSig(canvasRef.current?.toDataURL("image/png") ?? "");
						},
						onTouchStart: (e) => {
							e.preventDefault();
							setDrawing(true);
							const ctx = canvasRef.current.getContext("2d");
							const p = pos(e);
							ctx.beginPath();
							ctx.moveTo(p.x, p.y);
						},
						onTouchMove: (e) => {
							e.preventDefault();
							if (!drawing) return;
							const ctx = canvasRef.current.getContext("2d");
							const p = pos(e);
							ctx.strokeStyle = "#1b1712";
							ctx.lineWidth = 2;
							ctx.lineCap = "round";
							ctx.lineTo(p.x, p.y);
							ctx.stroke();
						},
						onTouchEnd: () => {
							setDrawing(false);
							setSig(canvasRef.current?.toDataURL("image/png") ?? "");
						}
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						variant: "ghost",
						size: "sm",
						className: "mt-2",
						onClick: () => {
							const canvas = canvasRef.current;
							const ctx = canvas?.getContext("2d");
							if (!canvas || !ctx) return;
							ctx.fillStyle = "#faf8f3";
							ctx.fillRect(0, 0, canvas.width, canvas.height);
							setSig("");
						},
						children: t("doc_clear")
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				className: "mt-4",
				type: "submit",
				children: t("doc_generate")
			})
		]
	});
}
function LibraryPanel() {
	const { t } = useI18n();
	const [q, setQ] = (0, import_react.useState)("");
	const [hits, setHits] = (0, import_react.useState)([]);
	const [expanded, setExpanded] = (0, import_react.useState)(null);
	const [saved, setSaved] = (0, import_react.useState)([]);
	async function reload() {
		setSaved(await listLibrary());
	}
	(0, import_react.useEffect)(() => {
		reload().catch(() => void 0);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
			className: "font-display text-2xl",
			children: t("lib_title")
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 text-sm text-muted",
			children: t("lib_help")
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 flex flex-col gap-2 sm:flex-row",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
				value: q,
				onChange: (e) => setQ(e.target.value),
				placeholder: t("lib_ph"),
				onKeyDown: (e) => e.key === "Enter" && void run()
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				onClick: () => void run(),
				children: t("lib_search")
			})]
		}),
		expanded && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mt-2 text-xs text-muted",
			children: [
				t("search_expanded"),
				": ",
				expanded
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-4 space-y-2",
			children: hits.map((h) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-xl border border-line bg-surface p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: `https://pubmed.ncbi.nlm.nih.gov/${h.id}/`,
						target: "_blank",
						rel: "noreferrer",
						className: "text-sm font-medium text-primary",
						children: h.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-xs text-muted",
						children: [
							h.authors,
							" · ",
							h.source,
							" · ",
							h.pubdate
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "sm",
						variant: "outline",
						className: "mt-2",
						onClick: async () => {
							const r = await saveArticle({ data: h });
							toast.success(r.already ? "Already saved" : t("toast_saved"));
							await reload();
						},
						children: t("save")
					})
				]
			}, h.id))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
			className: "mt-8 text-sm font-medium",
			children: t("lib_saved")
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-2 space-y-2",
			children: [saved.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: t("lib_empty")
			}), saved.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-xl border border-line bg-surface p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: `https://pubmed.ncbi.nlm.nih.gov/${a.pubmed_id}/`,
						className: "text-sm font-medium text-primary",
						target: "_blank",
						rel: "noreferrer",
						children: a.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-xs text-muted",
						children: a.note || "—"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-2 flex gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "sm",
							variant: "ghost",
							onClick: async () => {
								const note = prompt("Note", a.note ?? "") ?? "";
								await updateArticleNote({ data: {
									id: a.id,
									note
								} });
								await reload();
							},
							children: "Note"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "sm",
							variant: "ghost",
							onClick: async () => {
								await deleteArticle({ data: a.id });
								await reload();
							},
							children: t("delete")
						})]
					})
				]
			}, a.id))]
		})
	] });
	async function run() {
		if (!q.trim()) {
			toast.error(t("enter_search"));
			return;
		}
		const res = await searchPubmed({ data: q });
		setExpanded(res.expanded !== q.trim() ? res.expanded : null);
		setHits(res.results);
	}
}
function ProfilePanel({ profile, onSaved }) {
	const { t, lang, setLang } = useI18n();
	const [form, setForm] = (0, import_react.useState)(profile);
	const [claiming, setClaiming] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		className: "max-w-xl space-y-3 rounded-xl border border-line bg-surface p-5",
		onSubmit: async (e) => {
			e.preventDefault();
			const saved = await updateProfile({ data: {
				full_name: form.full_name ?? "",
				preferred_language: lang,
				ic_number: form.ic_number ?? "",
				phone: form.phone ?? "",
				date_of_birth: form.date_of_birth ?? "",
				gender: form.gender ?? "",
				allergies: form.allergies ?? "",
				medications: form.medications ?? ""
			} });
			toast.success(t("toast_saved"));
			onSaved(saved);
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "font-display text-2xl",
				children: t("profile_title")
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: t("auth_fullname") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
				value: form.full_name ?? "",
				onChange: (e) => setForm({
					...form,
					full_name: e.target.value
				})
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: t("doc_ic") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
				value: form.ic_number ?? "",
				onChange: (e) => setForm({
					...form,
					ic_number: e.target.value
				})
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: t("profile_phone") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
				value: form.phone ?? "",
				onChange: (e) => setForm({
					...form,
					phone: e.target.value
				})
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: t("profile_allergies") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
				value: form.allergies ?? "",
				onChange: (e) => setForm({
					...form,
					allergies: e.target.value
				})
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: t("profile_meds") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
				value: form.medications ?? "",
				onChange: (e) => setForm({
					...form,
					medications: e.target.value
				})
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				type: "submit",
				children: t("profile_save")
			}),
			form.role !== "doctor" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				type: "button",
				variant: "outline",
				className: "ml-2",
				disabled: claiming,
				onClick: async () => {
					setClaiming(true);
					try {
						const r = await claimClinician();
						setLang(lang);
						toast.success(t("toast_claimed"));
						onSaved(r.profile);
					} catch (e) {
						toast.error(e instanceof Error ? e.message : "Could not claim");
					} finally {
						setClaiming(false);
					}
				},
				children: t("auth_clinician")
			})
		]
	});
}
function fileToDataUrl(file) {
	return new Promise((resolve, reject) => {
		const reader = new FileReader();
		reader.onload = () => resolve(String(reader.result));
		reader.onerror = () => reject(reader.error);
		reader.readAsDataURL(file);
	});
}
var SplitComponent = ClinicApp;
//#endregion
export { SplitComponent as component };
