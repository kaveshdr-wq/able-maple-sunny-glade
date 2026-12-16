import { useEffect, useMemo, useRef, useState } from "react";
import {
  Calendar,
  Clock,
  FileText,
  Library,
  Stethoscope,
  UserRound,
  Video,
  Upload,
  Check,
  X,
  Trash2,
  NotebookPen,
  Plus,
} from "lucide-react";
import { toast } from "sonner";
import { useCurrentUserState } from "@/lib/auth/use-current-user";
import { RedirectToSignIn } from "@/lib/auth/gates";
import { useI18n } from "@/lib/language";
import { DAYS, DOCTOR } from "@/lib/clinic";
import { formatBytes, formatKlDateTime, initials } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { openLetterhead, type LetterheadInput } from "@/lib/letterhead";
import {
  addAvailability,
  bookAppointment,
  claimClinician,
  deleteAppointment,
  deleteArticle,
  deleteFile,
  getFile,
  getMe,
  getStats,
  listAppointments,
  listAvailability,
  listLibrary,
  listOpenSlots,
  listPatients,
  recordDocument,
  removeAvailability,
  saveArticle,
  saveNotes,
  searchPubmed,
  setAppointmentStatus,
  updateArticleNote,
  updateProfile,
  uploadFile,
  type Appointment,
  type Profile,
  type PubMedHit,
  type Slot,
} from "@/lib/server/clinic";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { PatientHome } from "@/components/patient-home";
import { cn } from "@/lib/utils";

type Tab =
  | "overview"
  | "visits"
  | "book"
  | "patients"
  | "hours"
  | "docs"
  | "library"
  | "profile";

export function ClinicApp() {
  const { user, isPending } = useCurrentUserState();
  const { t, lang } = useI18n();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [isDoctor, setIsDoctor] = useState(false);
  const [tab, setTab] = useState<Tab>("overview");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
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

  if (isPending || loading) {
    return (
      <div className="min-h-screen bg-canvas">
        <SiteHeader solid />
        <div className="mx-auto max-w-6xl px-4 py-16 text-sm text-muted">{t("loading")}</div>
      </div>
    );
  }
  if (!user) return <RedirectToSignIn />;

  const tabs: { id: Tab; label: string; icon: typeof Calendar; doctor?: boolean; patient?: boolean }[] = [
    { id: "overview", label: t("tab_overview"), icon: Stethoscope },
    { id: "visits", label: t("tab_visits"), icon: Calendar },
    { id: "book", label: t("tab_book"), icon: Clock, patient: true },
    { id: "patients", label: t("tab_patients"), icon: UserRound, doctor: true },
    { id: "hours", label: t("tab_hours"), icon: Clock, doctor: true },
    { id: "docs", label: t("tab_docs"), icon: FileText, doctor: true },
    { id: "library", label: t("tab_library"), icon: Library, doctor: true },
    { id: "profile", label: t("tab_profile"), icon: UserRound },
  ];

  const visible = tabs.filter((tb) => {
    if (tb.doctor && !isDoctor) return false;
    if (tb.patient && isDoctor) return false;
    return true;
  });

  return (
    <div className="min-h-screen bg-canvas">
      <SiteHeader solid />
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.2em] text-primary uppercase">
              {isDoctor ? t("dash_doctor") : t("dash_patient")}
            </p>
            <h1 className="mt-1 font-display text-3xl font-medium">
              {t("dash_hello")}, {profile?.full_name || user.displayName || "there"}
            </h1>
          </div>
          <Badge tone={isDoctor ? "primary" : "muted"}>{isDoctor ? t("role_doctor") : t("role_patient")}</Badge>
        </div>

        <div role="tablist" aria-label="Dashboard sections" className="mt-6 flex gap-2 overflow-x-auto pb-2">
          {visible.map((tb, index) => {
            const Icon = tb.icon;
            return (
              <button
                key={tb.id}
                id={`dashboard-tab-${tb.id}`}
                type="button"
                role="tab"
                aria-selected={tab === tb.id}
                aria-controls="dashboard-tabpanel"
                tabIndex={tab === tb.id ? 0 : -1}
                onClick={() => setTab(tb.id)}
                onKeyDown={(event) => {
                  if (event.key !== "ArrowRight" && event.key !== "ArrowLeft" && event.key !== "Home" && event.key !== "End") return;
                  event.preventDefault();
                  const nextIndex = event.key === "Home" ? 0 : event.key === "End" ? visible.length - 1 : (index + (event.key === "ArrowRight" ? 1 : -1) + visible.length) % visible.length;
                  const nextTab = visible[nextIndex];
                  setTab(nextTab.id);
                  document.getElementById(`dashboard-tab-${nextTab.id}`)?.focus();
                }}
                className={cn(
                  "inline-flex h-10 shrink-0 items-center gap-2 rounded-full border px-4 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                  tab === tb.id ? "border-primary bg-primary text-primary-fg" : "border-line bg-surface text-muted hover:border-primary/50 hover:text-ink",
                )}
              >
                <Icon aria-hidden="true" className="size-3.5" />
                {tb.label}
              </button>
            );
          })}
        </div>

        <div id="dashboard-tabpanel" role="tabpanel" aria-labelledby={`dashboard-tab-${tab}`} tabIndex={0} className="mt-8 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">
          {tab === "overview" && (
            {isDoctor ? (
              <Overview isDoctor onBook={() => setTab("book")} onVisits={() => setTab("visits")} />
            ) : profile ? (
              <PatientHome
                profile={profile}
                displayName={user.displayName ?? "there"}
                onBook={() => setTab("book")}
                onVisits={() => setTab("visits")}
                onProfile={() => setTab("profile")}
              />
            ) : null}
          )}
          {tab === "visits" && <Visits isDoctor={isDoctor} lang={lang} />}
          {tab === "book" && <BookPanel />}
          {tab === "patients" && <PatientsPanel />}
          {tab === "hours" && <HoursPanel />}
          {tab === "docs" && <DocsPanel />}
          {tab === "library" && <LibraryPanel />}
          {tab === "profile" && profile && (
            <ProfilePanel
              profile={profile}
              onSaved={(p) => {
                setProfile(p);
                setIsDoctor(p.role === "doctor");
              }}
            />
          )}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

function Overview({
  isDoctor,
  onBook,
  onVisits,
}: {
  isDoctor: boolean;
  onBook: () => void;
  onVisits: () => void;
}) {
  const { t } = useI18n();
  const [stats, setStats] = useState({ visits: 0, patients: 0, pending: 0, hours: 0 });
  useEffect(() => {
    getStats()
      .then(setStats)
      .catch(() => undefined);
  }, []);
  const cards = isDoctor
    ? [
        [t("stat_visits"), stats.visits],
        [t("stat_patients"), stats.patients],
        [t("stat_pending"), stats.pending],
        [t("stat_hours"), stats.hours],
      ]
    : [
        [t("stat_visits"), stats.visits],
        [t("stat_pending"), stats.pending],
      ];
  return (
    <div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map(([label, n]) => (
          <div key={label} className="rounded-xl border border-line bg-surface p-5">
            <p className="font-display text-3xl tabular-nums">{n}</p>
            <p className="mt-1 text-xs text-muted">{label}</p>
          </div>
        ))}
      </div>
      <div className="mt-6 rounded-xl border border-line bg-surface p-6">
        <p className="font-display text-xl">{DOCTOR.fullName}</p>
        <p className="mt-1 text-sm text-muted">
          MMC {DOCTOR.mmcNo} · {DOCTOR.qualification}
        </p>
        <p className="mt-3 text-sm">{DOCTOR.specialty} · {DOCTOR.place}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {!isDoctor && (
            <Button onClick={onBook}>{t("tab_book")}</Button>
          )}
          <Button variant="outline" onClick={onVisits}>
            {t("tab_visits")}
          </Button>
        </div>
      </div>
      {!isDoctor && (
        <div className="mt-6 rounded-xl bg-soft p-6">
          <p className="text-sm font-medium">{t("prep_title")}</p>
          <ul className="mt-3 space-y-1.5 text-sm text-muted">
            <li>{t("prep_1")}</li>
            <li>{t("prep_2")}</li>
            <li>{t("prep_3")}</li>
            <li>{t("prep_4")}</li>
          </ul>
        </div>
      )}
    </div>
  );
}

function statusTone(s: string): "muted" | "ok" | "warn" | "danger" | "primary" {
  if (s === "confirmed") return "ok";
  if (s === "pending") return "warn";
  if (s === "cancelled") return "danger";
  if (s === "completed") return "primary";
  return "muted";
}

function Visits({ isDoctor, lang }: { isDoctor: boolean; lang: "en" | "ms" }) {
  const { t } = useI18n();
  const [rows, setRows] = useState<Appointment[]>([]);
  const [notesFor, setNotesFor] = useState<Appointment | null>(null);
  async function reload() {
    const list = await listAppointments();
    setRows(list);
  }
  useEffect(() => {
    reload().catch((e) => toast.error(e.message));
  }, []);

  async function onUpload(id: string) {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/*,.pdf,.txt";
    input.onchange = async () => {
      const file = input.files?.[0];
      if (!file) return;
      if (file.size > 700_000) {
        toast.error("Keep files under 700 KB.");
        return;
      }
      const content = await fileToDataUrl(file);
      try {
        await uploadFile({
          data: { appointmentId: id, fileName: file.name, fileType: file.type, content },
        });
        toast.success(t("toast_uploaded"));
        await reload();
      } catch (e) {
        toast.error(e instanceof Error ? e.message : "Upload failed");
      }
    };
    input.click();
  }

  return (
    <div className="space-y-3">
      {rows.length === 0 && (
        <div className="rounded-xl border border-dashed border-line p-10 text-center text-sm text-muted">
          {t("no_appointments")}
        </div>
      )}
      {rows.map((a) => (
        <article key={a.id} className="rounded-xl border border-line bg-surface p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="font-medium">{a.other_name || (isDoctor ? "Patient" : DOCTOR.shortName)}</p>
              <p className="mt-1 text-sm text-muted">
                {formatKlDateTime(a.scheduled_at, lang)} · {a.reason || "General consultation"}
              </p>
            </div>
            <Badge tone={statusTone(a.status)}>
              {a.status === "pending"
                ? t("status_pending")
                : a.status === "confirmed"
                  ? t("status_confirmed")
                  : a.status === "cancelled"
                    ? t("status_cancelled")
                    : t("status_completed")}
            </Badge>
          </div>
          {a.files?.length ? (
            <ul className="mt-3 space-y-1 text-sm">
              {a.files.map((f) => (
                <li key={f.id} className="flex items-center gap-2">
                  <button
                    type="button"
                    className="text-primary underline-offset-2 hover:underline"
                    onClick={async () => {
                      const file = await getFile({ data: f.id });
                      if (!file.content) return;
                      const aTag = document.createElement("a");
                      aTag.href = file.content;
                      aTag.download = file.fileName;
                      aTag.click();
                    }}
                  >
                    {f.file_name}
                  </button>
                  <span className="text-xs text-muted">{formatBytes(f.file_size ?? 0)}</span>
                  {isDoctor && (
                    <button
                      type="button"
                      className="text-danger"
                      onClick={async () => {
                        await deleteFile({ data: f.id });
                        await reload();
                      }}
                    >
                      <Trash2 className="size-3.5" />
                    </button>
                  )}
                </li>
              ))}
            </ul>
          ) : null}
          <div className="mt-4 flex flex-wrap gap-2">
            {isDoctor && a.status === "pending" && (
              <>
                <Button
                  size="sm"
                  onClick={async () => {
                    await setAppointmentStatus({ data: { id: a.id, status: "confirmed" } });
                    toast.success(t("toast_accepted"));
                    await reload();
                  }}
                >
                  <Check className="size-3.5" /> {t("accept")}
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={async () => {
                    await setAppointmentStatus({ data: { id: a.id, status: "cancelled" } });
                    toast.success(t("toast_declined"));
                    await reload();
                  }}
                >
                  <X className="size-3.5" /> {t("decline")}
                </Button>
              </>
            )}
            {a.status === "confirmed" && a.meeting_link && (
              <Button size="sm" asChild>
                <a href={a.meeting_link} target="_blank" rel="noreferrer">
                  <Video className="size-3.5" /> {t("join_call")}
                </a>
              </Button>
            )}
            {isDoctor && (
              <Button size="sm" variant="outline" onClick={() => setNotesFor(a)}>
                <NotebookPen className="size-3.5" /> {t("notes")}
              </Button>
            )}
            <Button size="sm" variant="outline" onClick={() => void onUpload(a.id)}>
              <Upload className="size-3.5" /> {t("upload")}
            </Button>
            {isDoctor && a.status === "confirmed" && (
              <Button
                size="sm"
                variant="ghost"
                onClick={async () => {
                  await setAppointmentStatus({ data: { id: a.id, status: "completed" } });
                  await reload();
                }}
              >
                {t("complete")}
              </Button>
            )}
            {(isDoctor || a.status === "pending") && (
              <Button
                size="sm"
                variant="ghost"
                onClick={async () => {
                  if (!confirm(t("delete") + "?")) return;
                  await deleteAppointment({ data: a.id });
                  toast.success(t("toast_deleted"));
                  await reload();
                }}
              >
                {t("delete")}
              </Button>
            )}
          </div>
        </article>
      ))}
      {notesFor && (
        <NotesDialog
          appt={notesFor}
          onClose={() => setNotesFor(null)}
          onSaved={async () => {
            setNotesFor(null);
            await reload();
          }}
        />
      )}
    </div>
  );
}

function NotesDialog({
  appt,
  onClose,
  onSaved,
}: {
  appt: Appointment;
  onClose: () => void;
  onSaved: () => void;
}) {
  const { t } = useI18n();
  const [just, setJust] = useState(appt.clinical_justification ?? "");
  const [notes, setNotes] = useState(appt.consultation_notes ?? "");
  const [rx, setRx] = useState(appt.prescription ?? "");
  const [ref, setRef] = useState(appt.referral_notes ?? "");
  const [consent, setConsent] = useState(!!appt.consent_given);
  const [ident, setIdent] = useState(!!appt.identity_confirmed);
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-ink/40 p-4">
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl border border-line bg-surface p-6">
        <h3 className="font-display text-2xl">{t("notes_title")}</h3>
        <div className="mt-4 space-y-3">
          <div>
            <Label>{t("notes_justification")}</Label>
            <Textarea value={just} onChange={(e) => setJust(e.target.value)} />
          </div>
          <div>
            <Label>{t("notes_consult")}</Label>
            <Textarea value={notes} onChange={(e) => setNotes(e.target.value)} />
          </div>
          <div>
            <Label>{t("notes_rx")}</Label>
            <Textarea value={rx} onChange={(e) => setRx(e.target.value)} />
          </div>
          <div>
            <Label>{t("notes_ref")}</Label>
            <Textarea value={ref} onChange={(e) => setRef(e.target.value)} />
          </div>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
            {t("notes_consent")}
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={ident} onChange={(e) => setIdent(e.target.checked)} />
            {t("notes_identity")}
          </label>
        </div>
        <div className="mt-5 flex justify-end gap-2">
          <Button variant="outline" onClick={onClose}>
            {t("cancel")}
          </Button>
          <Button
            onClick={async () => {
              await saveNotes({
                data: {
                  id: appt.id,
                  clinical_justification: just,
                  consultation_notes: notes,
                  prescription: rx,
                  referral_notes: ref,
                  consent_given: consent,
                  identity_confirmed: ident,
                },
              });
              toast.success(t("toast_saved"));
              onSaved();
            }}
          >
            {t("notes_save")}
          </Button>
        </div>
      </div>
    </div>
  );
}

function BookPanel() {
  const { t, lang } = useI18n();
  const [slots, setSlots] = useState<Slot[]>([]);
  const [hasDoctor, setHasDoctor] = useState(true);
  const [picked, setPicked] = useState<string>("");
  const [reason, setReason] = useState("");
  const [history, setHistory] = useState("");
  const [consent, setConsent] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    listOpenSlots()
      .then((r) => {
        setHasDoctor(!!r.doctor);
        setSlots(r.slots);
      })
      .catch((e) => toast.error(e.message));
  }, []);

  const grouped = useMemo(() => {
    const map = new Map<string, Slot[]>();
    for (const s of slots) {
      const list = map.get(s.day) ?? [];
      list.push(s);
      map.set(s.day, list);
    }
    return [...map.entries()];
  }, [slots]);

  if (!hasDoctor) {
    return <p className="text-sm text-muted">{t("book_need_doctor")}</p>;
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="rounded-xl border border-line bg-surface p-5">
        <h3 className="font-display text-2xl">{t("book_pick")}</h3>
        {grouped.length === 0 && <p className="mt-4 text-sm text-muted">{t("book_none")}</p>}
        <div className="mt-4 max-h-[28rem] space-y-4 overflow-y-auto pr-1">
          {grouped.map(([day, list]) => (
            <div key={day}>
              <p className="text-xs font-medium tracking-wide text-muted uppercase">{day}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {list.map((s) => (
                  <button
                    key={s.iso}
                    type="button"
                    onClick={() => setPicked(s.iso)}
                    className={cn(
                      "rounded-full border px-3 py-1.5 text-xs tabular-nums",
                      picked === s.iso ? "border-primary bg-primary text-primary-fg" : "border-line hover:border-primary/40",
                    )}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <form
        className="rounded-xl border border-line bg-surface p-5"
        onSubmit={async (e) => {
          e.preventDefault();
          setBusy(true);
          try {
            await bookAppointment({
              data: { scheduledAt: picked, reason, history, consent },
            });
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
        }}
      >
        <h3 className="font-display text-2xl">{t("book_title")}</h3>
        {picked && (
          <p className="mt-2 text-sm text-primary">{formatKlDateTime(picked, lang)}</p>
        )}
        <div className="mt-4">
          <Label>{t("book_reason")}</Label>
          <Input value={reason} onChange={(e) => setReason(e.target.value)} placeholder={t("book_reason_ph")} required />
        </div>
        <div className="mt-3">
          <Label>{t("book_history")}</Label>
          <Textarea value={history} onChange={(e) => setHistory(e.target.value)} placeholder={t("book_history_ph")} />
        </div>
        <label className="mt-4 flex items-start gap-2 text-sm">
          <input
            type="checkbox"
            className="mt-1"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            required
          />
          <span>{t("book_consent")}</span>
        </label>
        <Button className="mt-5 w-full" disabled={busy || !picked || !consent}>
          {t("book_submit")}
        </Button>
        <p className="mt-3 text-xs text-muted">{t("hours_tz")}</p>
      </form>
    </div>
  );
}

function PatientsPanel() {
  const { t } = useI18n();
  const [rows, setRows] = useState<{ user_id: string; full_name: string | null; created_at: string; visits: number }[]>(
    [],
  );
  useEffect(() => {
    listPatients()
      .then(setRows)
      .catch((e) => toast.error(e.message));
  }, []);
  if (!rows.length) return <p className="text-sm text-muted">{t("empty_patients")}</p>;
  return (
    <div className="space-y-2">
      {rows.map((p) => (
        <div key={p.user_id} className="flex items-center justify-between rounded-xl border border-line bg-surface px-4 py-4">
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-full bg-soft text-sm font-medium">
              {initials(p.full_name)}
            </span>
            <div>
              <p className="font-medium">{p.full_name || "Patient"}</p>
              <p className="text-xs text-muted">{p.visits} visits</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function HoursPanel() {
  const { t, lang } = useI18n();
  const [rows, setRows] = useState<{ id: string; day_of_week: number; start_time: string; end_time: string }[]>([]);
  const [day, setDay] = useState(1);
  const [start, setStart] = useState("09:00");
  const [end, setEnd] = useState("17:00");
  async function reload() {
    setRows(await listAvailability());
  }
  useEffect(() => {
    reload().catch((e) => toast.error(e.message));
  }, []);
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <form
        className="rounded-xl border border-line bg-surface p-5"
        onSubmit={async (e) => {
          e.preventDefault();
          await addAvailability({ data: { day, start, end } });
          toast.success(t("toast_hours"));
          await reload();
        }}
      >
        <h3 className="font-display text-2xl">{t("hours_add")}</h3>
        <div className="mt-4">
          <Label>{t("hours_day")}</Label>
          <select
            className="h-11 w-full rounded-md border border-line bg-surface px-3 text-sm"
            value={day}
            onChange={(e) => setDay(Number(e.target.value))}
          >
            {DAYS.map((d) => (
              <option key={d.i} value={d.i}>
                {lang === "ms" ? d.ms : d.en}
              </option>
            ))}
          </select>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-3">
          <div>
            <Label>{t("hours_start")}</Label>
            <Input type="time" value={start} onChange={(e) => setStart(e.target.value)} />
          </div>
          <div>
            <Label>{t("hours_end")}</Label>
            <Input type="time" value={end} onChange={(e) => setEnd(e.target.value)} />
          </div>
        </div>
        <Button className="mt-4" type="submit">
          <Plus className="size-4" /> {t("hours_save")}
        </Button>
      </form>
      <div>
        {rows.length === 0 && <p className="text-sm text-muted">{t("hours_none")}</p>}
        <div className="space-y-2">
          {rows.map((r) => (
            <div key={r.id} className="flex items-center justify-between rounded-xl border border-line bg-surface px-4 py-3">
              <p className="text-sm">
                {lang === "ms" ? DAYS[Number(r.day_of_week)].ms : DAYS[Number(r.day_of_week)].en} · {r.start_time}–{r.end_time}
              </p>
              <Button
                size="sm"
                variant="ghost"
                onClick={async () => {
                  await removeAvailability({ data: r.id });
                  await reload();
                }}
              >
                {t("hours_remove")}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function DocsPanel() {
  const { t } = useI18n();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [drawing, setDrawing] = useState(false);
  const [sig, setSig] = useState("");
  const [form, setForm] = useState<LetterheadInput>({
    type: "mc",
    name: "",
    ic: "",
    dob: "",
    gender: "",
    dateOfExam: new Date().toISOString().slice(0, 10),
    diagnosis: "",
    restFrom: new Date().toISOString().slice(0, 10),
    restTo: "",
    notes: "",
    refTo: "",
    refReason: "",
    refUrgency: "Routine",
    sumComplaint: "",
    sumAssessment: "",
    sumPlan: "",
    signature: "",
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = "#faf8f3";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }, []);

  function pos(e: React.MouseEvent | React.TouchEvent) {
    const canvas = canvasRef.current!;
    const r = canvas.getBoundingClientRect();
    const t = "touches" in e ? e.touches[0] : e;
    return { x: t.clientX - r.left, y: t.clientY - r.top };
  }

  return (
    <form
      className="rounded-xl border border-line bg-surface p-5"
      onSubmit={async (e) => {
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
        const payload = { ...form, signature: sig };
        openLetterhead(payload);
        await recordDocument({
          data: { docType: form.type, patientName: form.name, payload: JSON.stringify(payload) },
        });
        toast.success(t("toast_doc"));
      }}
    >
      <h3 className="font-display text-2xl">{t("doc_title")}</h3>
      {form.type === "mc" && <p className="mt-2 text-sm text-warn">{t("doc_mc_warning")}</p>}
      <div className="mt-4">
        <Label>{t("doc_type")}</Label>
        <select
          className="h-11 w-full rounded-md border border-line bg-canvas px-3 text-sm"
          value={form.type}
          onChange={(e) => setForm({ ...form, type: e.target.value as LetterheadInput["type"] })}
        >
          <option value="mc">{t("doc_mc")}</option>
          <option value="referral">{t("doc_referral")}</option>
          <option value="summary">{t("doc_summary")}</option>
        </select>
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div>
          <Label>{t("doc_name")}</Label>
          <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
        </div>
        <div>
          <Label>{t("doc_ic")}</Label>
          <Input value={form.ic} onChange={(e) => setForm({ ...form, ic: e.target.value })} required />
        </div>
        <div>
          <Label>{t("doc_dob")}</Label>
          <Input value={form.dob} onChange={(e) => setForm({ ...form, dob: e.target.value })} />
        </div>
        <div>
          <Label>{t("doc_gender")}</Label>
          <select
            className="h-11 w-full rounded-md border border-line bg-canvas px-3 text-sm"
            value={form.gender}
            onChange={(e) => setForm({ ...form, gender: e.target.value })}
          >
            <option value="">{t("gender_select")}</option>
            <option value="Male">{t("gender_m")}</option>
            <option value="Female">{t("gender_f")}</option>
            <option value="Other">{t("gender_o")}</option>
          </select>
        </div>
        <div>
          <Label>{t("doc_exam")}</Label>
          <Input type="date" value={form.dateOfExam} onChange={(e) => setForm({ ...form, dateOfExam: e.target.value })} />
        </div>
      </div>
      {form.type === "mc" && (
        <div className="mt-4 space-y-3">
          <div>
            <Label>{t("doc_diagnosis")}</Label>
            <Textarea value={form.diagnosis} onChange={(e) => setForm({ ...form, diagnosis: e.target.value })} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label>{t("doc_rest_from")}</Label>
              <Input type="date" value={form.restFrom} onChange={(e) => setForm({ ...form, restFrom: e.target.value })} />
            </div>
            <div>
              <Label>{t("doc_rest_to")}</Label>
              <Input type="date" value={form.restTo} onChange={(e) => setForm({ ...form, restTo: e.target.value })} />
            </div>
          </div>
          <div>
            <Label>{t("doc_notes")}</Label>
            <Textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
          </div>
        </div>
      )}
      {form.type === "referral" && (
        <div className="mt-4 space-y-3">
          <div>
            <Label>{t("doc_ref_to")}</Label>
            <Input value={form.refTo} onChange={(e) => setForm({ ...form, refTo: e.target.value })} />
          </div>
          <div>
            <Label>{t("doc_ref_reason")}</Label>
            <Textarea value={form.refReason} onChange={(e) => setForm({ ...form, refReason: e.target.value })} />
          </div>
          <div>
            <Label>{t("doc_urgency")}</Label>
            <select
              className="h-11 w-full rounded-md border border-line bg-canvas px-3 text-sm"
              value={form.refUrgency}
              onChange={(e) => setForm({ ...form, refUrgency: e.target.value })}
            >
              <option>{t("doc_routine")}</option>
              <option>{t("doc_urgent")}</option>
              <option>{t("doc_emergency")}</option>
            </select>
          </div>
        </div>
      )}
      {form.type === "summary" && (
        <div className="mt-4 space-y-3">
          <div>
            <Label>{t("doc_complaint")}</Label>
            <Textarea value={form.sumComplaint} onChange={(e) => setForm({ ...form, sumComplaint: e.target.value })} />
          </div>
          <div>
            <Label>{t("doc_assess")}</Label>
            <Textarea value={form.sumAssessment} onChange={(e) => setForm({ ...form, sumAssessment: e.target.value })} />
          </div>
          <div>
            <Label>{t("doc_plan")}</Label>
            <Textarea value={form.sumPlan} onChange={(e) => setForm({ ...form, sumPlan: e.target.value })} />
          </div>
        </div>
      )}
      <div className="mt-5">
        <Label>{t("doc_sign")}</Label>
        <canvas
          ref={canvasRef}
          width={500}
          height={140}
          className="w-full max-w-lg touch-none rounded-md border border-line bg-canvas"
          onMouseDown={(e) => {
            setDrawing(true);
            const canvas = canvasRef.current!;
            const ctx = canvas.getContext("2d")!;
            const p = pos(e);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
          }}
          onMouseMove={(e) => {
            if (!drawing) return;
            const canvas = canvasRef.current!;
            const ctx = canvas.getContext("2d")!;
            const p = pos(e);
            ctx.strokeStyle = "#1b1712";
            ctx.lineWidth = 2;
            ctx.lineCap = "round";
            ctx.lineTo(p.x, p.y);
            ctx.stroke();
          }}
          onMouseUp={() => {
            setDrawing(false);
            setSig(canvasRef.current?.toDataURL("image/png") ?? "");
          }}
          onTouchStart={(e) => {
            e.preventDefault();
            setDrawing(true);
            const canvas = canvasRef.current!;
            const ctx = canvas.getContext("2d")!;
            const p = pos(e);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
          }}
          onTouchMove={(e) => {
            e.preventDefault();
            if (!drawing) return;
            const canvas = canvasRef.current!;
            const ctx = canvas.getContext("2d")!;
            const p = pos(e);
            ctx.strokeStyle = "#1b1712";
            ctx.lineWidth = 2;
            ctx.lineCap = "round";
            ctx.lineTo(p.x, p.y);
            ctx.stroke();
          }}
          onTouchEnd={() => {
            setDrawing(false);
            setSig(canvasRef.current?.toDataURL("image/png") ?? "");
          }}
        />
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="mt-2"
          onClick={() => {
            const canvas = canvasRef.current;
            const ctx = canvas?.getContext("2d");
            if (!canvas || !ctx) return;
            ctx.fillStyle = "#faf8f3";
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            setSig("");
          }}
        >
          {t("doc_clear")}
        </Button>
      </div>
      <Button className="mt-4" type="submit">
        {t("doc_generate")}
      </Button>
    </form>
  );
}

function LibraryPanel() {
  const { t } = useI18n();
  const [q, setQ] = useState("");
  const [hits, setHits] = useState<PubMedHit[]>([]);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [saved, setSaved] = useState<Awaited<ReturnType<typeof listLibrary>>>([]);
  async function reload() {
    setSaved(await listLibrary());
  }
  useEffect(() => {
    reload().catch(() => undefined);
  }, []);
  return (
    <div>
      <h3 className="font-display text-2xl">{t("lib_title")}</h3>
      <p className="mt-1 text-sm text-muted">{t("lib_help")}</p>
      <div className="mt-4 flex flex-col gap-2 sm:flex-row">
        <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("lib_ph")} onKeyDown={(e) => e.key === "Enter" && void run()} />
        <Button
          onClick={() => void run()}
        >
          {t("lib_search")}
        </Button>
      </div>
      {expanded && (
        <p className="mt-2 text-xs text-muted">
          {t("search_expanded")}: {expanded}
        </p>
      )}
      <div className="mt-4 space-y-2">
        {hits.map((h) => (
          <div key={h.id} className="rounded-xl border border-line bg-surface p-4">
            <a href={`https://pubmed.ncbi.nlm.nih.gov/${h.id}/`} target="_blank" rel="noreferrer" className="text-sm font-medium text-primary">
              {h.title}
            </a>
            <p className="mt-1 text-xs text-muted">
              {h.authors} · {h.source} · {h.pubdate}
            </p>
            <Button
              size="sm"
              variant="outline"
              className="mt-2"
              onClick={async () => {
                const r = await saveArticle({ data: h });
                toast.success(r.already ? "Already saved" : t("toast_saved"));
                await reload();
              }}
            >
              {t("save")}
            </Button>
          </div>
        ))}
      </div>
      <h4 className="mt-8 text-sm font-medium">{t("lib_saved")}</h4>
      <div className="mt-2 space-y-2">
        {saved.length === 0 && <p className="text-sm text-muted">{t("lib_empty")}</p>}
        {saved.map((a) => (
          <div key={a.id} className="rounded-xl border border-line bg-surface p-4">
            <a href={`https://pubmed.ncbi.nlm.nih.gov/${a.pubmed_id}/`} className="text-sm font-medium text-primary" target="_blank" rel="noreferrer">
              {a.title}
            </a>
            <p className="mt-1 text-xs text-muted">{a.note || "—"}</p>
            <div className="mt-2 flex gap-2">
              <Button
                size="sm"
                variant="ghost"
                onClick={async () => {
                  const note = prompt("Note", a.note ?? "") ?? "";
                  await updateArticleNote({ data: { id: a.id, note } });
                  await reload();
                }}
              >
                Note
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={async () => {
                  await deleteArticle({ data: a.id });
                  await reload();
                }}
              >
                {t("delete")}
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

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

function ProfilePanel({ profile, onSaved }: { profile: Profile; onSaved: (p: Profile) => void }) {
  const { t, lang, setLang } = useI18n();
  const [form, setForm] = useState(profile);
  const [claiming, setClaiming] = useState(false);
  return (
    <form
      className="max-w-xl space-y-3 rounded-xl border border-line bg-surface p-5"
      onSubmit={async (e) => {
        e.preventDefault();
        const saved = await updateProfile({
          data: {
            full_name: form.full_name ?? "",
            preferred_language: lang,
            ic_number: form.ic_number ?? "",
            phone: form.phone ?? "",
            date_of_birth: form.date_of_birth ?? "",
            gender: form.gender ?? "",
            allergies: form.allergies ?? "",
            medications: form.medications ?? "",
          },
        });
        toast.success(t("toast_saved"));
        onSaved(saved);
      }}
    >
      <h3 className="font-display text-2xl">{t("profile_title")}</h3>
      <div>
        <Label>{t("auth_fullname")}</Label>
        <Input value={form.full_name ?? ""} onChange={(e) => setForm({ ...form, full_name: e.target.value })} />
      </div>
      <div>
        <Label>{t("doc_ic")}</Label>
        <Input value={form.ic_number ?? ""} onChange={(e) => setForm({ ...form, ic_number: e.target.value })} />
      </div>
      <div>
        <Label>{t("profile_phone")}</Label>
        <Input value={form.phone ?? ""} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
      </div>
      <div>
        <Label>{t("profile_allergies")}</Label>
        <Textarea value={form.allergies ?? ""} onChange={(e) => setForm({ ...form, allergies: e.target.value })} />
      </div>
      <div>
        <Label>{t("profile_meds")}</Label>
        <Textarea value={form.medications ?? ""} onChange={(e) => setForm({ ...form, medications: e.target.value })} />
      </div>
      <Button type="submit">{t("profile_save")}</Button>
      {form.role !== "doctor" && (
        <Button
          type="button"
          variant="outline"
          className="ml-2"
          disabled={claiming}
          onClick={async () => {
            setClaiming(true);
            try {
              const r = await claimClinician();
              setLang(lang);
              toast.success(t("toast_claimed"));
              onSaved(r.profile as Profile);
            } catch (e) {
              toast.error(e instanceof Error ? e.message : "Could not claim");
            } finally {
              setClaiming(false);
            }
          }}
        >
          {t("auth_clinician")}
        </Button>
      )}
    </form>
  );
}

function fileToDataUrl(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}
