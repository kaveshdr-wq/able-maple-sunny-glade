import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { AlertTriangle, Phone, Stethoscope, RotateCcw } from "lucide-react";
import { useI18n } from "@/lib/language";
import { RED_FLAGS } from "@/lib/clinic";
import { Button } from "@/components/ui/button";

export function CareNavigator() {
  const { t, lang } = useI18n();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [result, setResult] = useState<"ok" | "person" | "emergency" | null>(null);

  return (
    <section id="care" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
      <p className="text-[11px] font-semibold tracking-[0.2em] text-primary uppercase">{t("care_kicker")}</p>
      <h2 className="mt-3 max-w-xl text-3xl font-medium sm:text-4xl">{t("care_title")}</h2>
      <p className="mt-3 max-w-xl text-muted">{t("care_sub")}</p>

      <div className="mt-10 rounded-xl border border-line bg-surface p-5 shadow-card sm:p-8">
        {step === 1 && (
          <div>
            <p className="font-display text-xl">{t("care_q1")}</p>
            <div className="mt-5 grid gap-2 sm:grid-cols-2">
              {RED_FLAGS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => {
                    setResult("emergency");
                    setStep(3);
                  }}
                  className="rounded-lg border border-line bg-canvas px-4 py-3.5 text-left text-sm transition-colors hover:border-danger/40 hover:bg-danger/5"
                >
                  {lang === "ms" ? f.ms : f.en}
                </button>
              ))}
            </div>
            <div className="mt-6">
              <Button variant="outline" onClick={() => setStep(2)}>
                {t("care_none")}
              </Button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <p className="font-display text-xl">{t("care_q2")}</p>
            <p className="mt-2 text-sm text-muted">{t("care_q2_hint")}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button
                variant="outline"
                onClick={() => {
                  setResult("person");
                  setStep(3);
                }}
              >
                {t("care_inperson")}
              </Button>
              <Button
                onClick={() => {
                  setResult("ok");
                  setStep(3);
                }}
              >
                {t("care_virtual")}
              </Button>
            </div>
          </div>
        )}

        {step === 3 && result && (
          <div
            className={
              result === "emergency"
                ? "rounded-lg border border-danger/30 bg-danger/5 p-5"
                : result === "person"
                  ? "rounded-lg border border-warn/30 bg-warn/5 p-5"
                  : "rounded-lg border border-ok/30 bg-ok/5 p-5"
            }
          >
            <div className="flex items-start gap-3">
              {result === "emergency" ? (
                <AlertTriangle className="mt-0.5 size-5 text-danger" />
              ) : result === "person" ? (
                <Stethoscope className="mt-0.5 size-5 text-warn" />
              ) : (
                <Stethoscope className="mt-0.5 size-5 text-ok" />
              )}
              <p className="text-sm leading-relaxed">
                {result === "emergency" ? t("care_emergency") : result === "person" ? t("care_inperson_msg") : t("care_ok")}
              </p>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {result === "emergency" && (
                <Button variant="danger" asChild>
                  <a href="tel:999">
                    <Phone className="size-4" />
                    {t("care_call")}
                  </a>
                </Button>
              )}
              {result === "ok" && (
                <Button asChild>
                  <Link to="/login">{t("care_book")}</Link>
                </Button>
              )}
              <Button
                variant="outline"
                onClick={() => {
                  setStep(1);
                  setResult(null);
                }}
              >
                <RotateCcw className="size-4" />
                {t("care_back")}
              </Button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
