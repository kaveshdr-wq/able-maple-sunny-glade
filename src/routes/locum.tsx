import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Building2, CalendarDays, Copy, MapPin, MessageCircle, ShieldCheck, Stethoscope } from "lucide-react";
import { toast } from "sonner";
import { EmergencyStrip, SiteFooter, SiteHeader } from "@/components/site-chrome";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/locum")({ component: LocumPage });

const steps = [
  { number: "01", title: "Share the vacancy", description: "Tell us the clinic location, date, shift hours and coverage required." },
  { number: "02", title: "Review the request", description: "JalurMD reviews the details and checks availability before confirming anything." },
  { number: "03", title: "Confirm the booking", description: "The clinic receives confirmation once the assignment has been accepted." },
];

function LocumPage() {

  const [clinic, setClinic] = useState("");
  const [location, setLocation] = useState("");
  const [date, setDate] = useState("");
  const [start, setStart] = useState("09:00");
  const [end, setEnd] = useState("18:00");
  const [rate, setRate] = useState("");
  const [notes, setNotes] = useState("");
  const vacancyMessage = useMemo(() => [
    "Hello JalurMD, I would like to enquire about GP locum coverage.",
    "",
    "Clinic: " + (clinic || "[Clinic name]"),
    "Location: " + (location || "[Area / city]"),
    "Date: " + (date || "[Date]"),
    "Shift: " + start + "–" + end,
    rate ? "Proposed rate: " + rate : "",
    notes ? "Additional details: " + notes : "",
    "",
    "Please let me know if this may be suitable. I understand the assignment is subject to availability and confirmation.",
  ].filter(Boolean).join("\n"), [clinic, location, date, start, end, rate, notes]);
  const canSend = Boolean(clinic.trim() && location.trim() && date && start && end);\n  const whatsappNumber = "61073534071";

  async function copyVacancy() {
    try {
      await navigator.clipboard.writeText(vacancyMessage);
      toast.success("Vacancy brief copied");
    } catch {
      toast.error("Copy unavailable. Please select and copy the message.");
    }
  }
  return (
    <div className="min-h-screen bg-canvas">
      <EmergencyStrip />
      <SiteHeader />
      <main>
        <section className="relative isolate overflow-hidden bg-[#102b32] text-white">
          <div className="pointer-events-none absolute -right-32 -top-40 -z-10 size-[34rem] rounded-full bg-teal-400/15 blur-3xl" />
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[1.1fr_.9fr]">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold tracking-wide text-teal-100"><Stethoscope className="size-4" /> JalurMD Locum</span>
              <h1 className="mt-7 font-display text-5xl leading-[1.04] font-semibold tracking-tight sm:text-6xl">Reliable GP locum coverage, made simpler.</h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-white/75">A direct, doctor-led locum service connecting Malaysian clinics with independent GP coverage, nationwide.</p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Button size="lg" className="h-12 rounded-full bg-white px-6 text-[#102b32] hover:bg-white/90" asChild><Link to="/login">Clinic sign in <ArrowRight className="ml-2 size-4" /></Link></Button>
                <a href="https://wa.me/61073534071?text=Hello%20Dr%20Kavesh%2C%20I%20would%20like%20to%20enquire%20about%20GP%20locum%20coverage." target="_blank" rel="noreferrer" className="inline-flex h-12 items-center rounded-full border border-white/30 px-6 text-sm font-semibold text-white transition hover:bg-white/10">WhatsApp Dr Kavesh</a>
              </div>
              <div className="mt-8 flex flex-wrap gap-2 text-xs font-medium text-white/70">
                <span className="rounded-full border border-white/15 px-3 py-2">Nationwide Malaysia</span><span className="rounded-full border border-white/15 px-3 py-2">General Practice</span><span className="rounded-full border border-white/15 px-3 py-2">Fixed-rate approach</span>
              </div>
            </div>
            <div className="rounded-[2rem] border border-white/15 bg-white/[0.07] p-6 shadow-2xl backdrop-blur-sm sm:p-8">
              <p className="text-xs font-bold tracking-[.18em] text-teal-200 uppercase">For clinics and healthcare providers</p>
              <h2 className="mt-4 font-display text-3xl font-semibold">Need a GP to cover a shift?</h2>
              <p className="mt-4 text-sm leading-7 text-white/70">Send the essential details and we'll review the request. A booking is only confirmed after availability and terms have been agreed.</p>
              <div className="mt-7 space-y-4">
                <div className="flex gap-3"><MapPin className="mt-0.5 size-5 shrink-0 text-teal-200" /><div><p className="font-semibold">Nationwide coverage</p><p className="mt-1 text-sm text-white/60">Requests from clinics across Malaysia</p></div></div>
                <div className="flex gap-3"><CalendarDays className="mt-0.5 size-5 shrink-0 text-teal-200" /><div><p className="font-semibold">Clear shift details</p><p className="mt-1 text-sm text-white/60">Date, hours, location and requirements</p></div></div>
                <div className="flex gap-3"><ShieldCheck className="mt-0.5 size-5 shrink-0 text-teal-200" /><div><p className="font-semibold">Doctor-reviewed confirmation</p><p className="mt-1 text-sm text-white/60">No assignment is confirmed automatically</p></div></div>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="grid gap-8 lg:grid-cols-[.85fr_1.15fr] lg:items-start">
            <div className="pt-2">
              <p className="text-xs font-bold tracking-[.2em] text-primary uppercase">A useful shortcut for clinics</p>
              <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight">Build a locum request in under a minute.</h2>
              <p className="mt-4 text-base leading-7 text-muted">Enter the shift details once. JalurMD turns them into a clear WhatsApp enquiry, so the important information arrives together instead of across a dozen messages.</p>
              <div className="mt-7 flex items-start gap-3 rounded-2xl border border-primary/15 bg-primary/5 p-4">
                <ShieldCheck className="mt-0.5 size-5 shrink-0 text-primary" />
                <p className="text-sm leading-6 text-ink/75">This is an enquiry template, not an instant booking. Availability, rate and terms are reviewed personally before anything is confirmed.</p>
              </div>
            </div>
            <div className="grid gap-5 rounded-[1.75rem] border border-line bg-white p-5 shadow-xl shadow-ink/5 sm:p-7">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-1.5 text-sm font-semibold text-ink">Clinic name
                  <input value={clinic} onChange={(e) => setClinic(e.target.value)} placeholder="e.g. Klinik Sentosa" className="h-11 rounded-xl border border-line bg-canvas px-3 font-normal outline-none focus:border-primary" />
                </label>
                <label className="grid gap-1.5 text-sm font-semibold text-ink">Location
                  <input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Area, city or state" className="h-11 rounded-xl border border-line bg-canvas px-3 font-normal outline-none focus:border-primary" />
                </label>
                <label className="grid gap-1.5 text-sm font-semibold text-ink">Shift date
                  <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="h-11 rounded-xl border border-line bg-canvas px-3 font-normal outline-none focus:border-primary" />
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <label className="grid gap-1.5 text-sm font-semibold text-ink">Start
                    <input type="time" value={start} onChange={(e) => setStart(e.target.value)} className="h-11 min-w-0 rounded-xl border border-line bg-canvas px-2 font-normal outline-none focus:border-primary" />
                  </label>
                  <label className="grid gap-1.5 text-sm font-semibold text-ink">End
                    <input type="time" value={end} onChange={(e) => setEnd(e.target.value)} className="h-11 min-w-0 rounded-xl border border-line bg-canvas px-2 font-normal outline-none focus:border-primary" />
                  </label>
                </div>
                <label className="grid gap-1.5 text-sm font-semibold text-ink sm:col-span-2">Proposed rate <span className="font-normal text-muted">(optional)</span>
                  <input value={rate} onChange={(e) => setRate(e.target.value)} placeholder="e.g. RM X per hour / session" className="h-11 rounded-xl border border-line bg-canvas px-3 font-normal outline-none focus:border-primary" />
                </label>
                <label className="grid gap-1.5 text-sm font-semibold text-ink sm:col-span-2">Additional details <span className="font-normal text-muted">(optional)</span>
                  <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={2} placeholder="Expected patient load, required experience, accommodation, etc." className="resize-y rounded-xl border border-line bg-canvas px-3 py-2 font-normal outline-none focus:border-primary" />
                </label>
              </div>
              <div className="rounded-2xl bg-[#102b32] p-4 text-white sm:p-5">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-xs font-bold tracking-[.16em] text-teal-200 uppercase">Your message preview</p>
                  <span className="rounded-full bg-white/10 px-2.5 py-1 text-[10px] text-white/65">WhatsApp-ready</span>
                </div>
                <pre className="mt-4 whitespace-pre-wrap font-sans text-sm leading-6 text-white/85">{vacancyMessage}</pre>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button type="button" variant="outline" className="h-12 flex-1 rounded-full" onClick={copyVacancy}><Copy className="mr-2 size-4" /> Copy request</Button>
                <Button type="button" className="h-12 flex-1 rounded-full" disabled={!canSend} onClick={() => window.open("https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent(vacancyMessage), "_blank", "noopener,noreferrer")}><MessageCircle className="mr-2 size-4" /> Continue in WhatsApp <ArrowRight className="ml-2 size-4" /></Button>
              </div>
              {!canSend && <p className="text-center text-xs text-muted">Add the clinic name, location and date to continue to WhatsApp.</p>}
            </div>
          </div>
        </section>
        <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
          <div className="max-w-2xl"><p className="text-xs font-bold tracking-[.2em] text-primary uppercase">A straightforward process</p><h2 className="mt-3 font-display text-4xl font-semibold tracking-tight">From vacancy to confirmed coverage.</h2><p className="mt-4 text-base leading-7 text-muted">JalurMD Locum starts with a simple request-and-confirm workflow. You stay in control of the booking until the details are agreed.</p></div>
          <div id="how-it-works" className="mt-10 grid gap-4 md:grid-cols-3">
            {steps.map((step) => <article key={step.number} className="rounded-2xl border border-line bg-white p-6"><span className="font-mono text-sm font-semibold text-primary">{step.number}</span><h3 className="mt-5 font-display text-2xl font-semibold">{step.title}</h3><p className="mt-3 text-sm leading-7 text-muted">{step.description}</p></article>)}
          </div>
        </section>
        <section className="border-y border-line bg-white"><div className="mx-auto grid max-w-7xl gap-8 px-5 py-14 sm:px-8 md:grid-cols-[1fr_auto] md:items-center"><div><p className="text-xs font-bold tracking-[.2em] text-primary uppercase">JalurMD Locum</p><h2 className="mt-3 font-display text-3xl font-semibold">A personal service, with clear communication.</h2><p className="mt-3 max-w-2xl text-sm leading-7 text-muted">The initial service is managed directly by Dr Kavesh. Availability, rates and each assignment are discussed before confirmation.</p></div><a href="https://wa.me/61073534071?text=Hello%20Dr%20Kavesh%2C%20I%20would%20like%20to%20enquire%20about%20GP%20locum%20coverage." target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 text-sm font-semibold text-primary hover:underline"><MessageCircle className="size-5" /> WhatsApp: +61073534071</a></div></section>
      </main>
      <SiteFooter />
    </div>
  );
}
