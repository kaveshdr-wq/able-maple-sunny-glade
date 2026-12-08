import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Building2, CalendarDays, MapPin, ShieldCheck, Stethoscope } from "lucide-react";
import { EmergencyStrip, SiteFooter, SiteHeader } from "@/components/site-chrome";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/locum")({ component: LocumPage });

const steps = [
  { number: "01", title: "Share the vacancy", description: "Tell us the clinic location, date, shift hours and coverage required." },
  { number: "02", title: "Review the request", description: "JalurMD reviews the details and checks availability before confirming anything." },
  { number: "03", title: "Confirm the booking", description: "The clinic receives confirmation once the assignment has been accepted." },
];

function LocumPage() {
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
                <a href="#how-it-works" className="inline-flex h-12 items-center rounded-full border border-white/30 px-6 text-sm font-semibold text-white transition hover:bg-white/10">How it works</a>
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
        <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
          <div className="max-w-2xl"><p className="text-xs font-bold tracking-[.2em] text-primary uppercase">A straightforward process</p><h2 className="mt-3 font-display text-4xl font-semibold tracking-tight">From vacancy to confirmed coverage.</h2><p className="mt-4 text-base leading-7 text-muted">JalurMD Locum starts with a simple request-and-confirm workflow. You stay in control of the booking until the details are agreed.</p></div>
          <div id="how-it-works" className="mt-10 grid gap-4 md:grid-cols-3">
            {steps.map((step) => <article key={step.number} className="rounded-2xl border border-line bg-white p-6"><span className="font-mono text-sm font-semibold text-primary">{step.number}</span><h3 className="mt-5 font-display text-2xl font-semibold">{step.title}</h3><p className="mt-3 text-sm leading-7 text-muted">{step.description}</p></article>)}
          </div>
        </section>
        <section className="border-y border-line bg-white"><div className="mx-auto grid max-w-7xl gap-8 px-5 py-14 sm:px-8 md:grid-cols-[1fr_auto] md:items-center"><div><p className="text-xs font-bold tracking-[.2em] text-primary uppercase">JalurMD Locum</p><h2 className="mt-3 font-display text-3xl font-semibold">A personal service, with clear communication.</h2><p className="mt-3 max-w-2xl text-sm leading-7 text-muted">The initial service is managed directly by Dr Kavesh. Availability, rates and each assignment are discussed before confirmation.</p></div><div className="flex items-center gap-3 text-sm text-muted"><Building2 className="size-5 text-primary" /> Clinic enquiries welcome</div></div></section>
      </main>
      <SiteFooter />
    </div>
  );
}
