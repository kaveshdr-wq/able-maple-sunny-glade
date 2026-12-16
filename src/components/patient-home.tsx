import { useEffect, useState } from "react";
import { ArrowRight, CalendarDays, ClipboardList, FileText, ShieldCheck, Stethoscope } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DOCTOR } from "@/lib/clinic";
import { formatKlDateTime } from "@/lib/utils";
import { listAppointments, type Appointment, type Profile } from "@/lib/server/clinic";

type Props = {
  profile: Profile;
  displayName: string;
  onBook: () => void;
  onVisits: () => void;
  onProfile: () => void;
};

function statusTone(status: string): "muted" | "ok" | "warn" | "danger" | "primary" {
  if (status === "confirmed") return "ok";
  if (status === "pending") return "warn";
  if (status === "cancelled") return "danger";
  if (status === "completed") return "primary";
  return "muted";
}

export function PatientHome({ profile, displayName, onBook, onVisits, onProfile }: Props) {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    listAppointments()
      .then((rows) => { if (active) setAppointments(rows); })
      .catch((error) => toast.error(error instanceof Error ? error.message : "Could not load appointments"))
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const now = Date.now();
  const upcoming = appointments
    .filter((item) => new Date(item.scheduled_at).getTime() >= now && ["pending", "confirmed"].includes(item.status))
    .sort((a, b) => a.scheduled_at.localeCompare(b.scheduled_at));
  const recent = appointments.filter((item) => item.status === "completed").slice(0, 3);
  const pending = appointments.filter((item) => item.status === "pending").length;

  return (
    <div className="space-y-7">
      <section className="overflow-hidden rounded-2xl bg-[#102b32] p-6 text-white sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[.2em] text-white/65">Your JalurMD patient space</p>
        <div className="mt-3 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-3xl font-semibold sm:text-4xl">Welcome, {profile.full_name || displayName || "there"}.</h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-white/75">A simpler place to manage appointments and stay connected with your care.</p>
          </div>
          <Button onClick={onBook} className="shrink-0 rounded-full bg-white px-5 text-[#102b32] hover:bg-white/90">
            Book a consultation <ArrowRight className="ml-2 size-4" />
          </Button>
        </div>
      </section>

      <section className="grid gap-3 sm:grid-cols-3">
        <article className="rounded-xl border border-line bg-surface p-5">
          <CalendarDays className="size-5 text-primary" />
          <p className="mt-4 font-display text-3xl tabular-nums">{upcoming.length}</p>
          <p className="mt-1 text-sm text-muted">Upcoming appointments</p>
        </article>
        <article className="rounded-xl border border-line bg-surface p-5">
          <ClipboardList className="size-5 text-primary" />
          <p className="mt-4 font-display text-3xl tabular-nums">{appointments.length}</p>
          <p className="mt-1 text-sm text-muted">Appointments on record</p>
        </article>
        <article className="rounded-xl border border-line bg-surface p-5">
          <ShieldCheck className="size-5 text-primary" />
          <p className="mt-4 font-display text-lg font-semibold">{pending ? `${pending} awaiting review` : "All caught up"}</p>
          <p className="mt-1 text-sm text-muted">Booking request status</p>
        </article>
      </section>

      <section className="grid gap-5 lg:grid-cols-[1.2fr_.8fr]">
        <div className="rounded-xl border border-line bg-surface p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[.16em] text-primary">Next steps</p>
              <h3 className="mt-1 font-display text-2xl">Your appointments</h3>
            </div>
            <Button variant="outline" size="sm" onClick={onVisits}>View all</Button>
          </div>
          {loading ? (
            <p className="mt-5 text-sm text-muted">Loading your appointments…</p>
          ) : upcoming.length === 0 ? (
            <div className="mt-5 rounded-xl border border-dashed border-line p-6 text-center">
              <CalendarDays className="mx-auto size-7 text-muted" />
              <p className="mt-3 text-sm font-medium">Nothing booked yet</p>
              <p className="mt-1 text-sm text-muted">Choose a suitable time to request your next consultation.</p>
              <Button className="mt-4" size="sm" onClick={onBook}>Find an appointment</Button>
            </div>
          ) : (
            <div className="mt-5 space-y-3">
              {upcoming.slice(0, 3).map((appointment) => (
                <article key={appointment.id} className="flex flex-wrap items-start justify-between gap-3 rounded-xl bg-canvas p-4">
                  <div>
                    <p className="font-medium">{formatKlDateTime(appointment.scheduled_at, "en")}</p>
                    <p className="mt-1 text-sm text-muted">{appointment.reason || "General consultation"}</p>
                    <p className="mt-1 text-xs text-muted">{appointment.other_name || DOCTOR.shortName}</p>
                  </div>
                  <Badge tone={statusTone(appointment.status)}>{appointment.status}</Badge>
                </article>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-xl border border-line bg-surface p-5 sm:p-6">
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-xl bg-primary/10 text-primary"><Stethoscope className="size-5" /></span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[.16em] text-primary">Your clinician</p>
              <h3 className="font-display text-xl">{DOCTOR.shortName}</h3>
            </div>
          </div>
          <p className="mt-4 text-sm leading-6 text-muted">{DOCTOR.qualification} · {DOCTOR.specialty}</p>
          <p className="mt-1 text-sm text-muted">{DOCTOR.place}</p>
          <Button variant="outline" className="mt-5 w-full" onClick={onProfile}>Update your details</Button>
        </div>
      </section>

      <section className="rounded-xl border border-line bg-surface p-5 sm:p-6">
        <div className="flex items-center gap-3">
          <FileText className="size-5 text-primary" />
          <h3 className="font-display text-xl">Clinical documents and summaries</h3>
        </div>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-muted">
          Documents and consultation summaries will appear here once they are securely linked to your verified patient account and released by your clinician. Your account alone does not automatically grant access to older clinic records.
        </p>
        <p className="mt-3 text-xs text-muted">For a copy of an earlier record in the meantime, please contact the clinic directly.</p>
      </section>

      {recent.length > 0 && (
        <section className="rounded-xl border border-line bg-surface p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <h3 className="font-display text-xl">Recent completed visits</h3>
            <Button variant="ghost" size="sm" onClick={onVisits}>Visit history <ArrowRight className="ml-1 size-3.5" /></Button>
          </div>
          <div className="mt-4 divide-y divide-line">
            {recent.map((visit) => (
              <div key={visit.id} className="py-3 first:pt-0 last:pb-0">
                <p className="text-sm font-medium">{formatKlDateTime(visit.scheduled_at, "en")}</p>
                <p className="mt-1 text-sm text-muted">{visit.reason || "General consultation"}</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
