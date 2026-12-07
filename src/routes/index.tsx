import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ShieldCheck, Clock3, Languages } from "lucide-react";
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
    getClinicHours()
      .then(setHours)
      .catch(() => undefined);
  }, []);

  const services = [
    ["01", t("service_video"), t("service_video_desc")],
    ["02", t("service_rx"), t("service_rx_desc")],
    ["03", t("service_labs"), t("service_labs_desc")],
    ["04", t("service_referral"), t("service_referral_desc")],
  ];
  const why = [
    [t("why_1_t"), t("why_1_d")],
    [t("why_2_t"), t("why_2_d")],
    [t("why_3_t"), t("why_3_d")],
  ];
  const how = [
    ["01", t("how_1_t"), t("how_1_d")],
    ["02", t("how_2_t"), t("how_2_d")],
    ["03", t("how_3_t"), t("how_3_d")],
  ];

  return (
    <div className="min-h-screen bg-canvas">
      <EmergencyStrip />
      <SiteHeader />
      <main>
        <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.22em] text-primary uppercase">{t("hero_kicker")}</p>
            <h1 className="mt-4 font-display text-[2.4rem] leading-[1.05] font-medium sm:text-6xl">{DOCTOR.fullName}</h1>
            <p className="mt-4 text-sm text-muted">
              {DOCTOR.qualification}
              <br />
              {DOCTOR.specialty} · {DOCTOR.place}
            </p>
            <p className="mt-6 max-w-xl text-[1.05rem] leading-relaxed text-ink/80">{t("hero_lead")}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button size="lg" asChild>
                <Link to="/login">
                  {t("hero_cta")}
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href="#care">{t("hero_secondary")}</a>
              </Button>
              <Button size="lg" variant="ghost" asChild>
                <Link to="/locum">Locum services</Link>
              </Button>
            </div>
            <div className="mt-8 flex flex-wrap gap-2">
              <span className="rounded-full bg-soft px-3 py-1 text-xs text-muted">{t("hero_registered")}</span>
              <span className="rounded-full bg-soft px-3 py-1 text-xs text-muted">{t("hero_mmc")}</span>
              <span className="rounded-full bg-soft px-3 py-1 text-xs text-muted">{t("hero_place")}</span>
            </div>
          </div>
          <figure className="relative">
            <div className="overflow-hidden rounded-xl border border-line shadow-card">
              <img
                src="/consulting-room.jpg"
                alt="Private consulting room, Taman Yarl"
                width={900}
                height={1200}
                className="aspect-4/5 w-full object-cover"
              />
            </div>
            <figcaption className="absolute right-4 bottom-4 left-4 rounded-lg bg-surface/90 px-4 py-3 text-sm backdrop-blur-sm">
              <p className="font-medium">{t("hero_named")}</p>
              <p className="text-xs text-muted">{DOCTOR.address}</p>
            </figcaption>
          </figure>
        </section>

        <section className="border-y border-line bg-surface">
          <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8 sm:grid-cols-4 sm:px-6">
            {[
              [t("trust_mmc"), ShieldCheck],
              [t("trust_reg"), ShieldCheck],
              [t("trust_visit"), Clock3],
              [t("trust_lang"), Languages],
            ].map(([label, Icon]) => {
              const I = Icon as typeof ShieldCheck;
              return (
                <div key={String(label)} className="flex items-center gap-3 text-sm whitespace-nowrap">
                  <I className="size-4 text-primary" />
                  <span>{label as string}</span>
                </div>
              );
            })}
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <p className="text-[11px] font-semibold tracking-[0.2em] text-primary uppercase">{t("service_kicker")}</p>
          <h2 className="mt-3 max-w-xl text-3xl font-medium sm:text-4xl">{t("service_title")}</h2>
          <div className="mt-10 divide-y divide-line border-y border-line">
            {services.map(([n, title, desc]) => (
              <article key={n} className="grid gap-2 py-6 sm:grid-cols-[4rem_1fr_1.4fr] sm:items-baseline">
                <p className="font-mono text-xs text-muted">{n}</p>
                <h3 className="font-display text-2xl font-medium">{title}</h3>
                <p className="text-sm text-muted">{desc}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="bg-primary text-primary-fg">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
            <p className="text-[11px] font-semibold tracking-[0.2em] uppercase opacity-80">{t("why_kicker")}</p>
            <h2 className="mt-3 max-w-xl text-3xl font-medium sm:text-4xl">{t("why_title")}</h2>
            <div className="mt-10 grid gap-8 sm:grid-cols-3">
              {why.map(([title, desc]) => (
                <article key={title}>
                  <h3 className="font-display text-xl">{title}</h3>
                  <p className="mt-2 text-sm text-primary-fg/80">{desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <CareNavigator />

        <section id="how" className="border-t border-line bg-surface">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
            <p className="text-[11px] font-semibold tracking-[0.2em] text-primary uppercase">{t("how_kicker")}</p>
            <h2 className="mt-3 text-3xl font-medium sm:text-4xl">{t("how_title")}</h2>
            <div className="mt-10 grid gap-6 sm:grid-cols-3">
              {how.map(([n, title, desc]) => (
                <article key={n} className="rounded-xl border border-line bg-canvas p-6">
                  <p className="font-mono text-xs text-muted">{n}</p>
                  <h3 className="mt-3 font-display text-2xl">{title}</h3>
                  <p className="mt-2 text-sm text-muted">{desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <HealthHub />

        <section className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl">{t("hours_title")}</h2>
            <p className="mt-1 text-xs text-muted">{t("hours_tz")}</p>
            <div className="mt-5 divide-y divide-line rounded-xl border border-line bg-surface">
              {hours.length === 0 ? (
                <p className="p-5 text-sm text-muted">{t("hours_empty")}</p>
              ) : (
                hours.map((h, i) => (
                  <div key={`${h.day_of_week}-${i}`} className="flex justify-between px-5 py-3 text-sm">
                    <span>{lang === "ms" ? DAYS[Number(h.day_of_week)].ms : DAYS[Number(h.day_of_week)].en}</span>
                    <span className="tabular-nums text-muted">
                      {h.start_time} – {h.end_time}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
          <div>
            <h2 className="font-display text-3xl">{t("practice_title")}</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">{t("practice_text")}</p>
            <p className="mt-4 text-sm font-medium">{t("practice_note")}</p>
            <img
              src="/letterhead-desk.jpg"
              alt=""
              className="mt-6 aspect-16/9 w-full rounded-xl object-cover"
            />
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
