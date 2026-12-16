import { useEffect, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { GROK_PROVIDERS, authClient, authEnabled, signIn } from "@/lib/auth/client";
import { useCurrentUserState } from "@/lib/auth/use-current-user";
import { useI18n } from "@/lib/language";
import { EmergencyStrip, SiteFooter, SiteHeader } from "@/components/site-chrome";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { claimClinician } from "@/lib/server/clinic";
import { toast } from "sonner";

export const Route = createFileRoute("/login")({
  validateSearch: (search: Record<string, unknown>) => ({
    mode: search.mode === "signup" ? ("signup" as const) : ("signin" as const),
  }),
  component: Login,
});

function Login() {
  const { t } = useI18n();
  const { mode: requestedMode } = Route.useSearch();
  const { user, isPending } = useCurrentUserState();
  const navigate = useNavigate();
  const [mode, setMode] = useState<"in" | "up">(requestedMode === "signup" ? "up" : "in");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [claim, setClaim] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!isPending && user) void navigate({ to: "/clinic" });
  }, [user, isPending, navigate]);

  async function afterAuth() {
    if (claim) {
      try {
        await claimClinician();
        toast.success(t("toast_claimed"));
      } catch (e) {
        toast.error(e instanceof Error ? e.message : "Could not claim practice");
      }
    }
    await navigate({ to: "/clinic" });
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!email || !password || (mode === "up" && !name)) {
      setError(t("auth_fill"));
      return;
    }
    setBusy(true);
    try {
      if (mode === "up") {
        const { error: err } = await authClient.signUp.email({
          email,
          password,
          name,
        });
        if (err) throw new Error(err.message);
        toast.success(t("toast_created"));
        const signed = await authClient.signIn.email({ email, password });
        if (signed.error) throw new Error(signed.error.message);
        await afterAuth();
      } else {
        const signed = await authClient.signIn.email({ email, password });
        if (signed.error) throw new Error(signed.error.message);
        toast.success(t("toast_welcome"));
        await afterAuth();
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Sign-in failed");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="min-h-screen bg-canvas">
      <EmergencyStrip />
      <SiteHeader />
      <main className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2">
        <div className="hidden lg:block">
          <img src="/consulting-room.jpg" alt="" className="aspect-4/5 w-full rounded-xl object-cover" />
        </div>
        <div className="mx-auto w-full max-w-md rounded-xl border border-line bg-surface p-6 sm:p-8">
          <Link to="/" className="text-xs text-muted hover:text-ink">
            ← {t("auth_back")}
          </Link>
          <h1 className="mt-4 font-display text-3xl">{mode === "in" ? t("auth_title_in") : t("auth_title_up")}</h1>
          <p className="mt-1 text-sm text-muted">{t("auth_sub")}</p>

          <form className="mt-6 space-y-3" onSubmit={(e) => void onSubmit(e)}>
            {mode === "up" && (
              <div>
                <Label htmlFor="name">{t("auth_fullname")}</Label>
                <Input id="name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
              </div>
            )}
            <div>
              <Label htmlFor="email">{t("auth_email")}</Label>
              <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
            </div>
            <div>
              <Label htmlFor="password">{t("auth_password")}</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete={mode === "up" ? "new-password" : "current-password"}
              />
            </div>
            {mode === "in" && <label className="flex items-start gap-2 text-xs text-muted">
              <input type="checkbox" className="mt-0.5" checked={claim} onChange={(e) => setClaim(e.target.checked)} />
              <span>
                <span className="block font-medium text-ink">{t("auth_clinician")}</span>
                {t("auth_clinician_hint")}
              </span>
            </label>}
            {error && <p className="text-sm text-danger">{error}</p>}
            <Button className="w-full" disabled={busy}>
              {mode === "in" ? t("auth_signin") : t("auth_signup_btn")}
            </Button>
          </form>

          <p className="mt-4 text-center text-sm text-muted">
            {mode === "in" ? t("auth_no_account") : t("auth_have_account")}{" "}
            <button
              type="button"
              className="font-medium text-primary"
              onClick={() => setMode(mode === "in" ? "up" : "in")}
            >
              {mode === "in" ? t("auth_signup_link") : t("auth_signin_link")}
            </button>
          </p>

          {authEnabled && (
            <div className="mt-6">
              <p className="mb-3 text-center text-[11px] tracking-wide text-muted uppercase">{t("auth_or")}</p>
              <div className="space-y-2">
                {GROK_PROVIDERS.map((p) => (
                  <Button
                    key={p.providerId}
                    type="button"
                    variant="outline"
                    className="w-full"
                    onClick={() => void signIn(p.providerId, { callbackURL: "/clinic" })}
                  >
                    Continue with {p.label}
                  </Button>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
