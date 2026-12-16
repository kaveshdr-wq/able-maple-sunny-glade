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
    <div className="bg-[#102b32] text-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-5 py-2 text-[11px] sm:px-8">
        <span className="text-white/75">{DOCTOR.place} · JalurMD</span>
        <a href="tel:999" className="font-semibold tracking-wide text-white/90 transition hover:text-white">{t("emergency")}</a>
      </div>
    </div>
  );
}

export function SiteHeader({ solid = false }: { solid?: boolean }) {
  const { t } = useI18n();
  const { isPending } = useCurrentUserState();
  return (
    <header className={solid ? "sticky top-0 z-40 border-b border-line bg-white" : "sticky top-0 z-40 border-b border-line/80 bg-white/90 backdrop-blur-xl"}>
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link to="/" className="flex min-w-0 items-center gap-3">
          <Mark className="size-10" />
          <span className="min-w-0">
            <span className="block font-display text-[22px] leading-none font-semibold tracking-tight text-ink">JalurMD</span>
            <span className="mt-1 block text-[10px] font-semibold tracking-[.16em] text-muted uppercase">Care, connected</span>
          </span>
        </Link>
        <nav className="flex items-center gap-2 sm:gap-5">
          <a href="/#care" className="hidden text-sm font-medium text-muted transition hover:text-primary md:inline">{t("nav_hub")}</a>
          <a href="/#how" className="hidden text-sm font-medium text-muted transition hover:text-primary md:inline">How it works</a>
          <Link to="/locum" className="hidden text-sm font-semibold text-primary transition hover:text-primary/80 md:inline">Locum</Link>
          <LangToggle />
          {isPending ? (
            <div className="h-10 w-24 animate-pulse rounded-full bg-soft" />
          ) : (
            <>
              <SignedOut>
                <Button variant="ghost" size="sm" className="hidden rounded-full sm:inline-flex" asChild><Link to="/login">{t("btn_signin")}</Link></Button>
                <Button size="sm" className="rounded-full px-5" asChild><Link to="/login" search={{ mode: "signup" }}>Create patient account</Link></Button>
              </SignedOut>
              <SignedIn>
                <Button variant="ghost" size="sm" className="rounded-full" asChild><Link to="/clinic">{t("btn_clinic")}</Link></Button>
                <UserButton />
              </SignedIn>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  const { t } = useI18n();
  return (
    <footer className="bg-[#102b32] text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-12 sm:px-8 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <div className="flex items-center gap-3">
            <Mark className="size-9" />
            <p className="font-display text-2xl font-semibold">JalurMD</p>
          </div>
          <p className="mt-3 text-sm text-white/70">{DOCTOR.fullName} · MMC {DOCTOR.mmcNo}</p>
          <p className="mt-1 max-w-lg text-xs leading-6 text-white/55">{t("footer_addr")}</p>
        </div>
        <div className="md:text-right">
          <p className="text-xs font-semibold tracking-[.18em] text-white/60 uppercase">{t("practice_note")}</p>
          <a href="tel:999" className="mt-3 inline-flex text-sm font-semibold text-white underline-offset-4 hover:underline">{t("emergency")}</a>
          <p className="mt-6 text-[11px] text-white/40">© {new Date().getFullYear()} JalurMD. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
