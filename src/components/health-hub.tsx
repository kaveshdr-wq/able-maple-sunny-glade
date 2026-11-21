import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Droplets, Scale, Bug, MoonStar, Leaf, Apple, BookOpen, Search } from "lucide-react";
import { useI18n } from "@/lib/language";
import { HUB_TOPICS, type HubTopic } from "@/lib/clinic";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { searchPubmed, type PubMedHit } from "@/lib/server/clinic";
import { cn } from "@/lib/utils";

const ICONS: Record<HubTopic, typeof Droplets> = {
  water: Droplets,
  bmi: Scale,
  dengue: Bug,
  fasting: MoonStar,
  microbiome: Leaf,
  nutrition: Apple,
  guidelines: BookOpen,
  research: Search,
};

export function HealthHub() {
  const { t } = useI18n();
  const [topic, setTopic] = useState<HubTopic>("bmi");
  const topics = useMemo(
    () =>
      HUB_TOPICS.map((h) => ({
        ...h,
        title: t(
          h.id === "water"
            ? "hub_water"
            : h.id === "bmi"
              ? "hub_bmi"
              : h.id === "dengue"
                ? "hub_dengue"
                : h.id === "fasting"
                  ? "hub_fasting"
                  : h.id === "microbiome"
                    ? "hub_micro"
                    : h.id === "nutrition"
                      ? "hub_nutrition"
                      : h.id === "guidelines"
                        ? "hub_guide"
                        : "hub_research",
        ),
        desc: t(
          h.id === "water"
            ? "hub_water_desc"
            : h.id === "bmi"
              ? "hub_bmi_desc"
              : h.id === "dengue"
                ? "hub_dengue_desc"
                : h.id === "fasting"
                  ? "hub_fasting_desc"
                  : h.id === "microbiome"
                    ? "hub_micro_desc"
                    : h.id === "nutrition"
                      ? "hub_nutrition_desc"
                      : h.id === "guidelines"
                        ? "hub_guide_desc"
                        : "hub_research_desc",
        ),
      })),
    [t],
  );

  return (
    <section id="tools" className="border-t border-line bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <p className="text-[11px] font-semibold tracking-[0.2em] text-primary uppercase">{t("hub_kicker")}</p>
        <h2 className="mt-3 max-w-2xl text-3xl font-medium sm:text-4xl">{t("hub_title")}</h2>
        <p className="mt-3 max-w-2xl text-muted">{t("hub_sub")}</p>

        <div className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-4" role="group" aria-label="Health topics">
          {topics.map((h) => {
            const Icon = ICONS[h.id];
            const active = topic === h.id;
            return (
              <button
                key={h.id}
                type="button"
                onClick={() => setTopic(h.id)}
                aria-pressed={active}
                aria-controls="health-topic-panel"
                className={cn(
                  "rounded-lg border px-3 py-3 text-left transition-colors",
                  active ? "border-primary bg-primary text-primary-fg" : "border-line bg-canvas hover:bg-soft",
                )}
              >
                <Icon className="size-4" />
                <p className="mt-2 text-sm font-medium">{h.title}</p>
                <p className={cn("text-[11px]", active ? "text-primary-fg/75" : "text-muted")}>{h.desc}</p>
              </button>
            );
          })}
        </div>

        <div id="health-topic-panel" role="region" aria-label={topics.find((h) => h.id === topic)?.title} aria-live="polite" className="mt-6 rounded-xl border border-line bg-canvas p-5 sm:p-7">
          {topic === "water" && <WaterPanel />}
          {topic === "bmi" && <BmiPanel />}
          {topic === "dengue" && <DenguePanel />}
          {topic === "fasting" && <FastingPanel />}
          {topic === "microbiome" && <VideoPanel yt="dA_LdHNcXYI" />}
          {topic === "nutrition" && <NutritionPanel />}
          {topic === "guidelines" && <GuidelinesPanel />}
          {topic === "research" && <PubmedPanel />}
          <p className="mt-6 text-xs text-muted">{t("hub_edu")}</p>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-xl bg-primary px-6 py-6 text-primary-fg sm:flex-row sm:items-center">
          <p className="font-display text-2xl">{t("hub_cta")}</p>
          <Button
            className="bg-surface text-ink hover:bg-canvas"
            asChild
          >
            <Link to="/login">{t("hub_cta_btn")}</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

function VideoPanel({ yt }: { yt: string }) {
  const [play, setPlay] = useState(false);
  if (!play) {
    return (
      <button
        type="button"
        onClick={() => setPlay(true)}
        className="relative block aspect-video w-full overflow-hidden rounded-lg bg-ink"
      >
        <img
          src={`https://i.ytimg.com/vi/${yt}/hqdefault.jpg`}
          alt=""
          className="h-full w-full object-cover opacity-80"
        />
        <span className="absolute inset-0 grid place-items-center">
          <span className="rounded-full bg-surface px-4 py-2 text-sm font-medium text-ink">Play</span>
        </span>
      </button>
    );
  }
  return (
    <div className="aspect-video overflow-hidden rounded-lg">
      <iframe
        title="Health education"
        src={`https://www.youtube-nocookie.com/embed/${yt}?autoplay=1&rel=0`}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        className="h-full w-full border-0"
      />
    </div>
  );
}

function BmiPanel() {
  const { t } = useI18n();
  const [h, setH] = useState("");
  const [w, setW] = useState("");
  const [out, setOut] = useState<string | null>(null);
  const [tone, setTone] = useState("ok");

  function calc() {
    const height = parseFloat(h);
    const weight = parseFloat(w);
    if (!height || !weight || height < 80 || weight < 20) {
      setOut("—");
      return;
    }
    const bmi = weight / (height / 100) ** 2;
    const r = Math.round(bmi * 10) / 10;
    let cat = "Obese II";
    let c = "danger";
    if (bmi < 18.5) {
      cat = "Underweight";
      c = "warn";
    } else if (bmi < 23) {
      cat = "Normal (Asian)";
      c = "ok";
    } else if (bmi < 25) {
      cat = "Overweight (Asian cut-off 23)";
      c = "warn";
    } else if (bmi < 30) {
      cat = "Obese I";
      c = "danger";
    }
    setTone(c);
    setOut(`${r} · ${cat}`);
  }

  return (
    <div>
      <h3 className="font-display text-2xl">{t("bmi_title")}</h3>
      <p className="mt-1 text-sm text-muted">{t("bmi_sub")}</p>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <div>
          <Label htmlFor="bh">{t("bmi_h")}</Label>
          <Input id="bh" type="number" value={h} onChange={(e) => setH(e.target.value)} placeholder="170" />
        </div>
        <div>
          <Label htmlFor="bw">{t("bmi_w")}</Label>
          <Input id="bw" type="number" value={w} onChange={(e) => setW(e.target.value)} placeholder="68" />
        </div>
      </div>
      <Button className="mt-4" size="sm" onClick={calc}>
        {t("bmi_calc")}
      </Button>
      {out && (
        <p role="status" aria-live="polite" className={cn("mt-4 font-display text-2xl", tone === "ok" ? "text-ok" : tone === "warn" ? "text-warn" : "text-danger")}>
          {out}
        </p>
      )}
      <p className="mt-3 text-xs text-muted">{t("bmi_note")}</p>
    </div>
  );
}

function WaterPanel() {
  const { t } = useI18n();
  const [w, setW] = useState("68");
  const [act, setAct] = useState<"desk" | "mix" | "out">("mix");
  const [litres, setLitres] = useState<number | null>(null);
  function calc() {
    const weight = parseFloat(w);
    if (!weight) return;
    const ml = weight * (act === "desk" ? 32 : act === "mix" ? 38 : 45);
    setLitres(Math.round((ml / 1000) * 10) / 10);
  }
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div>
        <h3 className="font-display text-2xl">{t("hydra_title")}</h3>
        <p className="mt-1 text-sm text-muted">{t("hydra_sub")}</p>
        <div className="mt-5">
          <Label>{t("hydra_w")}</Label>
          <Input type="number" value={w} onChange={(e) => setW(e.target.value)} />
        </div>
        <p className="mt-4 text-xs font-medium text-muted">{t("hydra_act")}</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {(
            [
              ["desk", t("hydra_desk")],
              ["mix", t("hydra_mix")],
              ["out", t("hydra_out")],
            ] as const
          ).map(([k, label]) => (
            <button
              key={k}
              type="button"
              onClick={() => setAct(k)}
              className={cn(
                "rounded-full border px-3 py-1.5 text-xs",
                act === k ? "border-primary bg-primary text-primary-fg" : "border-line",
              )}
            >
              {label}
            </button>
          ))}
        </div>
        <Button className="mt-4" size="sm" onClick={calc}>
          {t("hydra_calc")}
        </Button>
        {litres != null && <p className="mt-4 font-display text-3xl text-primary">{litres} L</p>}
        <p className="mt-3 text-xs text-muted">{t("hydra_note")}</p>
      </div>
      <VideoPanel yt="fSRxZXbQVxA" />
    </div>
  );
}

function DenguePanel() {
  const { t } = useI18n();
  return (
    <div>
      <h3 className="font-display text-2xl">{t("dengue_title")}</h3>
      <p className="mt-2 text-sm text-muted">{t("dengue_p")}</p>
      <div className="mt-5 rounded-lg border border-danger/25 bg-danger/5 p-4">
        <p className="text-sm font-medium text-danger">{t("dengue_warn")}</p>
        <ul className="mt-3 space-y-1.5 text-sm">
          <li>{t("dengue_1")}</li>
          <li>{t("dengue_2")}</li>
          <li>{t("dengue_3")}</li>
          <li>{t("dengue_4")}</li>
        </ul>
        <Button variant="danger" className="mt-4" size="sm" asChild>
          <a href="tel:999">{t("care_call")}</a>
        </Button>
      </div>
    </div>
  );
}

function FastingPanel() {
  const { t } = useI18n();
  return (
    <div>
      <h3 className="font-display text-2xl">{t("fast_title")}</h3>
      <p className="mt-2 text-sm text-muted">{t("fast_p")}</p>
      <ul className="mt-5 space-y-2 text-sm">
        <li className="rounded-md bg-surface px-4 py-3">{t("fast_1")}</li>
        <li className="rounded-md bg-surface px-4 py-3">{t("fast_2")}</li>
        <li className="rounded-md bg-surface px-4 py-3">{t("fast_3")}</li>
      </ul>
    </div>
  );
}

function NutritionPanel() {
  const { t } = useI18n();
  const rows = [t("nutri_1"), t("nutri_2"), t("nutri_3"), t("nutri_4")];
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div>
        <h3 className="font-display text-2xl">{t("hub_nutrition")}</h3>
        <div className="mt-4 space-y-2">
          {rows.map((r, i) => (
            <div
              key={r}
              className="rounded-md px-4 py-3 text-sm"
              style={{
                background:
                  i === 0
                    ? "color-mix(in oklab, var(--color-ok) 14%, transparent)"
                    : i === 3
                      ? "color-mix(in oklab, var(--color-danger) 10%, transparent)"
                      : "color-mix(in oklab, var(--color-primary) 10%, transparent)",
              }}
            >
              {r}
            </div>
          ))}
        </div>
      </div>
      <VideoPanel yt="l20tVzngVos" />
    </div>
  );
}

function GuidelinesPanel() {
  const links = [
    ["WHO Fact Sheets", "https://www.who.int/news-room/fact-sheets"],
    ["PubMed", "https://pubmed.ncbi.nlm.nih.gov/"],
    ["Ministry of Health Malaysia", "https://www.moh.gov.my/"],
    ["Malaysian Medical Council", "https://mmc.gov.my/"],
    ["CPG Malaysia", "https://www.moh.gov.my/index.php/pages/view/133"],
  ];
  return (
    <div>
      <h3 className="font-display text-2xl">Trusted clinical sources</h3>
      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        {links.map(([label, href]) => (
          <a
            key={href}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md border border-line bg-surface px-4 py-3 text-sm hover:border-primary/40"
          >
            {label}
          </a>
        ))}
      </div>
    </div>
  );
}

function PubmedPanel() {
  const { t } = useI18n();
  const [q, setQ] = useState("");
  const [loading, setLoading] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [results, setResults] = useState<PubMedHit[]>([]);
  const [err, setErr] = useState<string | null>(null);

  async function run() {
    if (!q.trim()) return;
    setLoading(true);
    setErr(null);
    try {
      const res = await searchPubmed({ data: q });
      setExpanded(res.expanded !== q.trim() ? res.expanded : null);
      setResults(res.results);
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Search failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <h3 className="font-display text-2xl">{t("lib_title")}</h3>
      <p className="mt-1 text-sm text-muted">{t("lib_help")}</p>
      <div className="mt-4 flex flex-col gap-2 sm:flex-row">
        <Input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={t("lib_ph")}
          onKeyDown={(e) => e.key === "Enter" && void run()}
        />
        <Button onClick={() => void run()} disabled={loading || !q.trim()}>{t("lib_search")}</Button>
      </div>
      {expanded && (
        <p className="mt-3 text-xs text-muted">
          {t("search_expanded")}: {expanded}
        </p>
      )}
      {loading && <p className="mt-4 text-sm text-muted" role="status" aria-live="polite">{t("searching")}</p>}
      {err && <p className="mt-4 text-sm text-danger" role="alert">{err}</p>}
      {!loading && !err && q.trim() && results.length === 0 && <p className="mt-4 rounded-md bg-surface px-4 py-3 text-sm text-muted" role="status">No articles found. Try a broader search term.</p>}
      <div className="mt-4 space-y-2">
        {results.map((r) => (
          <a
            key={r.id}
            href={`https://pubmed.ncbi.nlm.nih.gov/${r.id}/`}
            target="_blank"
            rel="noopener noreferrer"
            className="block rounded-md border border-line bg-surface px-4 py-3 hover:border-primary/40"
          >
            <p className="text-sm font-medium text-primary">{r.title}</p>
            <p className="mt-1 text-xs text-muted">
              {r.authors} · {r.source} · {r.pubdate}
            </p>
          </a>
        ))}
      </div>
    </div>
  );
}
