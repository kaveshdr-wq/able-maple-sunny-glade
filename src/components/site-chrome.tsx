import { Link } from "@tanstack/react-router";
import { SignedIn, SignedOut, UserButton } from "@/lib/auth/gates";
import { useCurrentUserState } from "@/lib/auth/use-current-user";
import { useI18n } from "@/lib/language";
import { DOCTOR } from "@/lib/clinic";
import { Button } from "@/components/ui/button";
import { LangToggle, Mark } from "@/components/mark";

export function EmergencyStrip() {
  const { t } = useI18n();
  return (
    <div className="bg-ink text-primary-fg">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2 text-[11px] tracking-wide sm:px-6">
        <span className="text-primary-fg/80">{DOCTOR.place}</span>
        <a href="tel:999" className="font-medium hover:text-surface">
          {t("emergency")}
        </a>
      </div>
    </div>
  );
}

export function SiteHeader({ solid = false }: { solid?: boolean }) {
  const { t } = useI18n();
  const { user, isPending } = useCurrentUserState();
  return (
    <header
      className={
        solid
          ? "sticky top-0 z-40 border-b border-line bg-surface"
          : "sticky top-0 z-40 border-b border-line/70 bg-surface/80 backdrop-blur-md"
      }
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link to="/" className="flex min-w-0 items-center gap-2.5">
          <Mark className="size-8 shrink-0" />
          <span className="min-w-0">
            <span className="font-display block text-[17px] leading-none font-semibold tracking-tight">
              KaveshMed
            </span>
            <span className="mt-0.5 block truncate text-[11px] text-muted">{t("brand_sub")}</span>
          </span>
        </Link>
        <nav className="flex items-center gap-1 sm:gap-2">
          <Link to="/locum" className="hidden text-sm text-muted hover:text-ink sm:inline">Locum</Link>
          <a href="/#tools" className="hidden text-sm text-muted hover:text-ink sm:inline">
            {t("nav_hub")}
          </a>
          <LangToggle />
          {isPending ? (
            <div className="h-8 w-20 animate-pulse rounded-full bg-soft" />
          ) : (
            <>
          <SignedOut>
                <Button variant="ghost" size="sm" className="hidden sm:inline-flex" asChild>
                  <Link to="/login">{t("btn_signin")}</Link>
                </Button>
                <Button size="sm" asChild>
                  <Link to="/login">{t("hero_cta")}</Link>
                </Button>
              </SignedOut>
              <SignedIn>
                <Button variant="ghost" size="sm" asChild>
                  <Link to="/clinic">{t("btn_clinic")}</Link>
                </Button>
                <UserButton />
              </SignedIn>
            </>
          )}
          {user ? null : null}
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  const { t } = useI18n();
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-10 sm:grid-cols-2 sm:px-6">
        <div>
          <div className="flex items-center gap-2">
            <Mark className="size-7" />
            <p className="font-display text-lg font-semibold">KaveshMed</p>
          </div>
          <p className="mt-2 text-sm text-muted">
            {DOCTOR.fullName} · MMC {DOCTOR.mmcNo}
          </p>
          <p className="mt-1 text-sm text-muted">{t("footer_addr")}</p>
        </div>
        <div className="sm:text-right">
          <p className="text-xs font-medium tracking-[0.18em] text-primary uppercase">{t("practice_note")}</p>
          <a href="tel:999" className="mt-2 inline-block text-sm font-medium text-ink underline-offset-4 hover:underline">
            {t("emergency")}
          </a>
        </div>
      </div>
    </footer>
  );
}
