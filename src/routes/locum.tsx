import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Building2, CheckCircle2, Clock3, ShieldCheck, Stethoscope } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { EmergencyStrip, SiteFooter, SiteHeader } from "@/components/site-chrome";
import { useCurrentUserState } from "@/lib/auth/use-current-user";
import {
  getLocumOnboarding,
  registerLocumFacility,
  saveLocumDoctorProfile,
  type LocumOnboarding,
} from "@/lib/server/locum";

export const Route = createFileRoute("/locum")({ component: LocumOnboardingPage });

const initialFacility = {
  legalName: "",
  displayName: "",
  facilityType: "clinic" as "clinic" | "private_hospital",
  siteName: "",
  addressLine1: "",
  postcode: "",
  city: "",
  state: "",
  contactPhone: "",
  registrationReference: "",
};

function StatusLine({ status }: { status: string }) {
  const verified = status === "verified" || status === "active";
  return (
    <span className={verified
      ? "inline-flex items-center gap-1.5 rounded-full bg-soft px-3 py-1 text-xs font-medium text-primary"
      : "inline-flex items-center gap-1.5 rounded-full bg-canvas px-3 py-1 text-xs font-medium text-muted"
    }>
      {verified ? <CheckCircle2 className="size-3.5" /> : <Clock3 className="size-3.5" />}
      {status.replaceAll("_", " ")}
    </span>
  );
}

function LocumOnboardingPage() {
  const { user, isPending } = useCurrentUserState();
  const [loading, setLoading] = useState(true);
  const [savingDoctor, setSavingDoctor] = useState(false);
  const [savingFacility, setSavingFacility] = useState(false);
  const [data, setData] = useState<LocumOnboarding | null>(null);
  const [doctor, setDoctor] = useState({
    displayName: "",
    professionalBio: "",
    yearsExperience: "",
    mmcReference: "",
    apcExpiry: "",
  });
  const [facility, setFacility] = useState(initialFacility);

  async function refresh() {
    const result = await getLocumOnboarding();
    setData(result);
    if (result.doctor) {
      setDoctor({
        displayName: result.doctor.display_name ?? "",
        professionalBio: result.doctor.professional_bio ?? "",
        yearsExperience: result.doctor.years_experience == null ? "" : String(result.doctor.years_experience),
        mmcReference: result.doctor.mmc_reference ?? "",
        apcExpiry: result.doctor.apc_expiry ?? "",
      });
    }
  }

  useEffect(() => {
    if (!isPending && user) {
      setLoading(true);
      void refresh()
        .catch((error) => toast.error(error instanceof Error ? error.message : "Could not load Locum profile"))
        .finally(() => setLoading(false));
    } else if (!isPending) {
      setLoading(false);
    }
  }, [user?.id, isPending]);

  async function saveDoctor(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSavingDoctor(true);
    try {
      await saveLocumDoctorProfile({
        displayName: doctor.displayName,
        professionalBio: doctor.professionalBio,
        yearsExperience: doctor.yearsExperience === "" ? null : Number(doctor.yearsExperience),
        mmcReference: doctor.mmcReference,
        apcExpiry: doctor.apcExpiry,
      });
      await refresh();
      toast.success("Doctor profile saved. Verification is pending.");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not save doctor profile");
    } finally {
      setSavingDoctor(false);
    }
  }

  async function createFacility(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSavingFacility(true);
    try {
      await registerLocumFacility(facility);
      setFacility(initialFacility);
      await refresh();
      toast.success("Facility registered. It is pending verification.");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not register facility");
    } finally {
      setSavingFacility(false);
    }
  }

  return (
    <div className="min-h-screen bg-canvas">
      <EmergencyStrip />
      <SiteHeader solid />
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
        <Link to="/" className="inline-flex items-center gap-2 text-xs text-muted hover:text-ink">
          <ArrowLeft className="size-3.5" /> Back to JalurMD
        </Link>

        <section className="mt-7 max-w-3xl">
          <p className="text-[11px] font-semibold tracking-[0.2em] text-primary uppercase">JalurMD Locum · Malaysia</p>
          <h1 className="mt-3 text-4xl font-medium sm:text-5xl">Your locum desk starts here.</h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
            Set up a doctor profile or register a clinic or private hospital. Your details stay within your account;
            profiles and facilities are not listed publicly until the relevant verification is completed.
          </p>
        </section>

        {isPending || loading ? (
          <div className="mt-10 rounded-xl border border-line bg-surface p-8 text-sm text-muted">Loading your Locum workspace…</div>
        ) : !user ? (
          <section className="mt-10 max-w-xl rounded-xl border border-line bg-surface p-7">
            <ShieldCheck className="size-8 text-primary" />
            <h2 className="mt-4 text-2xl">Sign in to continue</h2>
            <p className="mt-2 text-sm text-muted">Your doctor and facility information will be saved securely to your account.</p>
            <Button className="mt-5" asChild><Link to="/login">Sign in or create an account</Link></Button>
          </section>
        ) : (
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <section className="rounded-xl border border-line bg-surface p-5 sm:p-7">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex size-10 items-center justify-center rounded-lg bg-soft text-primary"><Stethoscope className="size-5" /></div>
                  <h2 className="mt-4 text-2xl">Doctor profile</h2>
                  <p className="mt-1 text-sm text-muted">For independent GP locum work nationwide.</p>
                </div>
                {data?.doctor && <StatusLine status={data.doctor.verification_status} />}
              </div>

              <form className="mt-6 space-y-4" onSubmit={(event) => void saveDoctor(event)}>
                <div>
                  <Label htmlFor="locum-display-name">Professional name</Label>
                  <Input id="locum-display-name" required minLength={2} maxLength={100} value={doctor.displayName} onChange={(event) => setDoctor({ ...doctor, displayName: event.target.value })} placeholder="Name shown to facilities" />
                </div>
                <div>
                  <Label htmlFor="locum-bio">Professional introduction</Label>
                  <Textarea id="locum-bio" maxLength={1200} rows={4} value={doctor.professionalBio} onChange={(event) => setDoctor({ ...doctor, professionalBio: event.target.value })} placeholder="Briefly describe your GP experience, clinical interests and locum availability." />
                </div>
                <div>
                  <Label htmlFor="locum-years">Years of GP experience</Label>
                  <Input id="locum-years" type="number" min="0" max="60" step="1" value={doctor.yearsExperience} onChange={(event) => setDoctor({ ...doctor, yearsExperience: event.target.value })} placeholder="e.g. 5" />
                </div>
                <div>
                  <Label htmlFor="locum-mmc">MMC registration reference</Label>
                  <Input id="locum-mmc" required maxLength={80} value={doctor.mmcReference} onChange={(event) => setDoctor({ ...doctor, mmcReference: event.target.value })} placeholder="MMC registration number" />
                </div>
                <div>
                  <Label htmlFor="locum-apc">Current APC expiry date</Label>
                  <Input id="locum-apc" required type="date" value={doctor.apcExpiry} onChange={(event) => setDoctor({ ...doctor, apcExpiry: event.target.value })} />
                </div>
                <p className="text-xs leading-relaxed text-muted">This first step records reference details only. Secure document upload and manual credential review are separate verification steps and are not enabled yet.</p>
                <Button type="submit" className="w-full" disabled={savingDoctor}>{savingDoctor ? "Saving…" : "Save doctor profile"}</Button>
              </form>

              {data?.doctor && (
                <div className="mt-6 rounded-lg border border-line bg-canvas p-4">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-sm font-medium">Profile saved</p>
                    <StatusLine status={data.doctor.profile_visibility} />
                  </div>
                  <p className="mt-2 text-xs text-muted">Your profile remains private until it is reviewed and approved for listing.</p>
                </div>
              )}
            </section>

            <section className="rounded-xl border border-line bg-surface p-5 sm:p-7">
              <div className="flex size-10 items-center justify-center rounded-lg bg-soft text-primary"><Building2 className="size-5" /></div>
              <h2 className="mt-4 text-2xl">Register a facility</h2>
              <p className="mt-1 text-sm text-muted">For clinics and private hospitals looking for GP locum cover.</p>

              <form className="mt-6 space-y-4" onSubmit={(event) => void createFacility(event)}>
                <div>
                  <Label htmlFor="facility-type">Facility type</Label>
                  <select id="facility-type" className="h-11 w-full rounded-md border border-line bg-surface px-3.5 text-sm text-ink" value={facility.facilityType} onChange={(event) => setFacility({ ...facility, facilityType: event.target.value as "clinic" | "private_hospital" })}>
                    <option value="clinic">Clinic</option>
                    <option value="private_hospital">Private hospital</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="facility-legal">Registered / legal name</Label>
                  <Input id="facility-legal" required maxLength={160} value={facility.legalName} onChange={(event) => setFacility({ ...facility, legalName: event.target.value })} />
                </div>
                <div>
                  <Label htmlFor="facility-display">Display name</Label>
                  <Input id="facility-display" required maxLength={120} value={facility.displayName} onChange={(event) => setFacility({ ...facility, displayName: event.target.value })} />
                </div>
                <div>
                  <Label htmlFor="facility-ref">Facility registration reference (optional)</Label>
                  <Input id="facility-ref" maxLength={80} value={facility.registrationReference} onChange={(event) => setFacility({ ...facility, registrationReference: event.target.value })} />
                </div>
                <div>
                  <Label htmlFor="facility-site">Branch / site name</Label>
                  <Input id="facility-site" required maxLength={120} value={facility.siteName} onChange={(event) => setFacility({ ...facility, siteName: event.target.value })} placeholder="Main branch" />
                </div>
                <div>
                  <Label htmlFor="facility-address">Street address</Label>
                  <Input id="facility-address" required maxLength={180} value={facility.addressLine1} onChange={(event) => setFacility({ ...facility, addressLine1: event.target.value })} />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label htmlFor="facility-postcode">Postcode</Label>
                    <Input id="facility-postcode" maxLength={12} value={facility.postcode} onChange={(event) => setFacility({ ...facility, postcode: event.target.value })} />
                  </div>
                  <div>
                    <Label htmlFor="facility-city">City / town</Label>
                    <Input id="facility-city" required maxLength={100} value={facility.city} onChange={(event) => setFacility({ ...facility, city: event.target.value })} />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label htmlFor="facility-state">State</Label>
                    <Input id="facility-state" required maxLength={80} value={facility.state} onChange={(event) => setFacility({ ...facility, state: event.target.value })} />
                  </div>
                  <div>
                    <Label htmlFor="facility-phone">Contact phone</Label>
                    <Input id="facility-phone" type="tel" maxLength={32} value={facility.contactPhone} onChange={(event) => setFacility({ ...facility, contactPhone: event.target.value })} />
                  </div>
                </div>
                <Button type="submit" className="w-full" disabled={savingFacility}>{savingFacility ? "Registering…" : "Register facility"}</Button>
              </form>
            </section>
          </div>
        )}

        {data?.facilities?.length ? (
          <section className="mt-8 rounded-xl border border-line bg-surface p-5 sm:p-7">
            <h2 className="text-2xl">Your facilities</h2>
            <div className="mt-4 divide-y divide-line">
              {data.facilities.map((item) => (
                <article key={`${item.id}-${item.site_id ?? "facility"}`} className="flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="font-medium">{item.display_name}</p>
                    <p className="mt-1 text-xs text-muted">{item.site_name ? `${item.site_name} · ` : ""}{[item.city, item.state].filter(Boolean).join(", ")}</p>
                    <p className="mt-1 text-xs text-muted">Your role: {item.membership_role}</p>
                  </div>
                  <StatusLine status={item.verification_status} />
                </article>
              ))}
            </div>
          </section>
        ) : null}

        <section className="mt-8 flex flex-col gap-3 rounded-xl border border-line bg-surface p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div>
            <p className="font-medium">Next stage: shift listings and booking</p>
            <p className="mt-1 text-sm text-muted">Once onboarding and verification are in place, the next module will let facilities publish GP shifts and doctors apply.</p>
          </div>
          <span className="inline-flex items-center gap-2 text-xs text-muted"><Clock3 className="size-4" /> Not yet active</span>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
