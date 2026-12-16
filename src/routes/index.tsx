import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight, ArrowUpRight, CalendarDays, Clock3, FlaskConical,
  Languages, MapPin, ShieldCheck, Stethoscope, Video,
} from "lucide-react";
import { EmergencyStrip, SiteFooter, SiteHeader } from "@/components/site-chrome";
import { CareNavigator } from "@/components/care-navigator";
import { HealthHub } from "@/components/health-hub";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/language";
import { DAYS, DOCTOR } from "@/lib/clinic";
import { getClinicHours } from "@/lib/server/clinic";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  const { t, lang } = useI18n();
  const [hours, setHours] = useState<{ day_of_week: number; start_time: string; end_time: string }[]>([]);

  useEffect(() => {
    getClinicHours().then(setHours).catch(() => undefined);
  }, []);

  const services = [
    { icon: Video, title: t("service_video"), desc: t("service_video_desc"), tag: "01" },
    { icon: Stethoscope, title: t("service_rx"), desc: t("service_rx_desc"), tag: "02" },
    { icon: FlaskConical, title: t("service_labs"), desc: t("service_labs_desc"), tag: "03" },
    { icon: ArrowUpRight, title: t("service_referral"), desc: t("service_referral_desc"), tag: "04" },
  ];
  const trust = [
    { icon: ShieldCheck, label: t("trust_mmc") },
    { icon: ShieldCheck, label: t("trust_reg") },
    { icon: Clock3, label: t("trust_visit") },
    { icon: Languages, label: t("trust_lang") },
  ];

  return (
    <div className="min-h-screen bg-canvas">
      <EmergencyStrip />
      <SiteHeader />
      <main>
        <section className="relative isolate overflow-hidden bg-surface">
          <div className="pointer-events-none absolute -right-36 -top-44 -z-10 size-[34rem] rounded-full bg-primary/8 blur-3xl" />
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[1.05fr_.95fr] lg:gap-16 lg:py-24">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary/5 px-3.5 py-2 text-xs font-semibold tracking-wide text-primary">
                <span className="size-2 rounded-full bg-emerald-500" />
                {t("hero_kicker")}
              </div>
              <h1 className="mt-7 max-w-2xl font-display text-5xl leading-[1.02] font-semibold tracking-tight text-ink sm:text-6xl lg:text-[4.5rem]">
                {DOCTOR.fullName}
              </h1>
              <p className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-medium text-muted">
                <span>{DOCTOR.qualification}</span>
                <span className="hidden text-line sm:inline">•</span>
                <span>{DOCTOR.specialty}</span>
              </p>
              <p className="mt-7 max-w-xl text-lg leading-8 text-ink/75">{t("hero_lead")}</p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Button size="lg" className="h-12 rounded-full px-6 shadow-lg shadow-primary/15" asChild>
                  <Link to="/login">
                    {t("hero_cta")} <ArrowRight className="ml-1 size-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="h-12 rounded-full border-line bg-white/70 px-6" asChild>
                  <a href="#care">{t("hero_secondary")}</a>
                </Button>
                <Button size="lg" variant="outline" className="h-12 rounded-full border-line bg-white/70 px-6" asChild>
                  <Link to="/login" search={{ mode: "signup" }}>Create patient account</Link>
                </Button>
              </div>
              <div className="mt-8 flex flex-wrap gap-2">
                {[t("hero_registered"), t("hero_mmc"), t("hero_place")].map((item) => (
                  <span key={item} className="rounded-full bg-canvas px-3.5 py-2 text-xs font-medium text-muted ring-1 ring-line/70">{item}</span>
                ))}
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[34rem]">
              <div className="absolute -inset-4 rounded-[2rem] bg-primary/5 rotate-3" />
              <figure className="relative overflow-hidden rounded-[1.7rem] bg-soft shadow-2xl shadow-ink/10">
                <img
                  src="/consulting-room.jpg"
                  alt="Private consulting room in Taman Yarl"
                  width={900}
                  height={1200}
                  className="aspect-[4/4.7] w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
                <figcaption className="absolute right-5 bottom-5 left-5 rounded-2xl border border-white/25 bg-white/90 p-4 shadow-xl backdrop-blur-md sm:p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-[10px] font-bold tracking-[.18em] text-primary uppercase">{t("hero_named")}</p>
                      <p className="mt-1 font-display text-xl font-semibold text-ink">{DOCTOR.shortName}</p>
                      <p className="mt-1 flex items-center gap-1.5 text-xs text-muted"><MapPin className="size-3.5" />{DOCTOR.place}</p>
                    </div>
                    <span className="rounded-xl bg-primary/10 p-3 text-primary"><Stethoscope className="size-5" /></span>
                  </div>
                </figcaption>
              </figure>
              <div className="absolute -left-5 top-10 hidden items-center gap-3 rounded-2xl border border-line/70 bg-white px-4 py-3 shadow-xl sm:flex">
                <span className="rounded-xl bg-emerald-50 p-2.5 text-emerald-700"><ShieldCheck className="size-5" /></span>
                <span><strong className="block text-sm text-ink">{t("hero_mmc")}</strong><small className="text-xs text-muted">Professional care</small></span>
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-line bg-white">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-y-5 px-5 py-7 sm:px-8 md:grid-cols-4">
            {trust.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-3 text-sm font-medium text-ink/75">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/7 text-primary"><Icon className="size-[18px]" /></span>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </section>

        <section id="doctor" className="border-y border-line bg-white">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[.8fr_1.2fr] lg:gap-16 lg:py-20">
            <div className="relative mx-auto w-full max-w-[19rem]">
              <div className="absolute -inset-3 rotate-3 rounded-[2rem] bg-primary/10" />
              <div className="relative overflow-hidden rounded-[1.7rem] border-[6px] border-white bg-soft shadow-xl shadow-ink/10">
                <img src="/dr-kavesh-profile.webp" alt="Dr Kavesh in clinical attire" width="400" height="400" className="aspect-square w-full object-cover" />
              </div>
              <div className="absolute -bottom-4 -right-3 rounded-xl border border-line bg-white px-4 py-3 shadow-lg">
                <p className="text-[10px] font-bold uppercase tracking-[.16em] text-primary">JalurMD</p>
                <p className="mt-0.5 text-sm font-semibold text-ink">Your doctor</p>
              </div>
            </div>
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-[.2em] text-primary uppercase">Meet your doctor</p>
              <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight sm:text-5xl">Care shaped by real clinical experience.</h2>
              <p className="mt-5 text-base leading-8 text-muted">Dr Kavesh brings a practical, patient-centred approach to every consultation, informed by experience across different clinical settings.</p>
              <article className="mb-4 rounded-2xl border border-primary/20 bg-primary/5 p-5 sm:col-span-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-bold uppercase tracking-[.16em] text-primary">Current</p>
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-primary ring-1 ring-primary/15">Integrative Digital Health</span>
                </div>
                <h3 className="mt-3 font-display text-xl font-semibold">Poliklinik Astra Medika</h3>
              </article>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <article className="rounded-2xl border border-line bg-canvas p-5">
                  <span className="grid size-10 place-items-center rounded-xl bg-primary/10 text-primary"><Stethoscope className="size-5" /></span>
                  <h3 className="mt-4 font-display text-xl font-semibold">Emergency Medicine</h3>
                  <p className="mt-1 text-sm text-muted">Alor Setar</p>
                </article>
                <article className="rounded-2xl border border-line bg-canvas p-5">
                  <span className="grid size-10 place-items-center rounded-xl bg-primary/10 text-primary"><MapPin className="size-5" /></span>
                  <h3 className="mt-4 font-display text-xl font-semibold">Unit Vector</h3>
                  <p className="mt-1 text-sm text-muted">Langkawi · 2019–2021</p>
                </article>
                <article className="rounded-2xl border border-line bg-canvas p-5">
                  <span className="grid size-10 place-items-center rounded-xl bg-primary/10 text-primary"><Video className="size-5" /></span>
                  <h3 className="mt-4 font-display text-xl font-semibold">Digital Health</h3>
                  <p className="mt-1 text-sm font-medium text-ink/75">Speedoc · Kuala Lumpur</p>
                  <p className="mt-1 text-sm font-medium text-ink/75">FEV3R · Malaysia</p>
                  <p className="mt-2 text-xs text-muted">2022–2025</p>
                </article>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold tracking-[.2em] text-primary uppercase">{t("service_kicker")}</p>
              <h2 className="mt-3 max-w-2xl font-display text-4xl font-semibold tracking-tight sm:text-5xl">{t("service_title")}</h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-muted">Thoughtful, accessible primary care with a clear next step at every stage.</p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {services.map(({ icon: Icon, title, desc, tag }) => (
              <article key={tag} className="group rounded-2xl border border-line bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5">
                <div className="flex items-center justify-between">
                  <span className="grid size-12 place-items-center rounded-2xl bg-primary/8 text-primary"><Icon className="size-5" /></span>
                  <span className="font-mono text-xs text-muted/70">{tag}</span>
                </div>
                <h3 className="mt-7 font-display text-2xl font-semibold">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted">{desc}</p>
                <a href="#how" className="mt-6 inline-flex items-center gap-2 text-xs font-semibold text-primary">Explore care <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" /></a>
              </article>
            ))}
          </div>
        </section>

        <section className="bg-primary text-primary-fg">
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
            <p className="text-xs font-bold tracking-[.2em] uppercase opacity-70">{t("why_kicker")}</p>
            <h2 className="mt-3 max-w-2xl font-display text-4xl font-semibold tracking-tight sm:text-5xl">{t("why_title")}</h2>
            <div className="mt-12 grid gap-8 sm:grid-cols-3">
              {[
                [t("why_1_t"), t("why_1_d")],
                [t("why_2_t"), t("why_2_d")],
                [t("why_3_t"), t("why_3_d")],
              ].map(([title, desc], i) => (
                <article key={title} className="border-t border-white/20 pt-5">
                  <p className="font-mono text-xs opacity-55">0{i + 1}</p>
                  <h3 className="mt-4 font-display text-2xl font-semibold">{title}</h3>
                  <p className="mt-3 text-sm leading-6 text-primary-fg/75">{desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <CareNavigator />

        <section id="how" className="border-y border-line bg-white">
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
            <p className="text-xs font-bold tracking-[.2em] text-primary uppercase">{t("how_kicker")}</p>
            <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight sm:text-5xl">{t("how_title")}</h2>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {[
                [t("how_1_t"), t("how_1_d")],
                [t("how_2_t"), t("how_2_d")],
                [t("how_3_t"), t("how_3_d")],
              ].map(([title, desc], i) => (
                <article key={title} className="rounded-2xl bg-canvas p-7">
                  <span className="grid size-10 place-items-center rounded-full bg-primary text-sm font-semibold text-primary-fg">{i + 1}</span>
                  <h3 className="mt-6 font-display text-2xl font-semibold">{title}</h3>
                  <p className="mt-3 text-sm leading-6 text-muted">{desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <HealthHub />

        <section className="mx-auto grid max-w-7xl gap-8 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:py-24">
          <div className="rounded-2xl border border-line bg-white p-7 sm:p-9">
            <div className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-xl bg-primary/8 text-primary"><CalendarDays className="size-5" /></span>
              <div><p className="text-xs font-bold tracking-wider text-primary uppercase">{t("hours_title")}</p><p className="text-xs text-muted">{t("hours_tz")}</p></div>
            </div>
            <div className="mt-6 divide-y divide-line">
              {hours.length === 0 ? (
                <p className="py-4 text-sm text-muted">{t("hours_empty")}</p>
              ) : hours.map((h, i) => (
                <div key={`${h.day_of_week}-${i}`} className="flex justify-between gap-4 py-3 text-sm">
                  <span className="font-medium">{lang === "ms" ? DAYS[Number(h.day_of_week)].ms : DAYS[Number(h.day_of_week)].en}</span>
                  <span className="tabular-nums text-muted">{h.start_time} – {h.end_time}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-col justify-center rounded-2xl bg-[#e8f1ef] p-7 sm:p-9">
            <p className="text-xs font-bold tracking-[.2em] text-primary uppercase">{t("practice_title")}</p>
            <h2 className="mt-3 font-display text-3xl font-semibold">{DOCTOR.shortName}</h2>
            <p className="mt-4 text-sm leading-7 text-ink/70">{t("practice_text")}</p>
            <p className="mt-4 text-sm font-semibold text-primary">{t("practice_note")}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button className="rounded-full" asChild><Link to="/login">{t("hero_cta")} <ArrowRight className="size-4" /></Link></Button>
              <Button variant="outline" className="rounded-full border-primary/20 bg-white" asChild><a href="tel:999">{t("emergency")}</a></Button>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
