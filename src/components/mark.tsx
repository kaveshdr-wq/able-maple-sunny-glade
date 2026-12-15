import { useI18n } from "@/lib/language";
import { cn } from "@/lib/utils";

export function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" className={cn("size-9", className)} aria-hidden>
      <rect width="36" height="36" rx="10" className="fill-primary" />
      <path
        d="M10 8.5c0 4.2 2.2 6.4 5.2 8.8l5.6 4.5c2.2 1.8 3.1 3.3 3.1 5.1 0 2.1-1.7 3.6-4.2 3.6-2.4 0-4.1-1.5-4.1-3.7"
        fill="none"
        className="stroke-primary-fg"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M24.5 7.5v7m-3.5-3.5h7"
        fill="none"
        className="stroke-primary-fg"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <circle cx="10" cy="8.5" r="2.1" className="fill-primary-fg" />
      <circle cx="15.6" cy="26.8" r="1.8" className="fill-primary-fg" />
    </svg>
  );
}

export function LangToggle() {
  const { lang, setLang } = useI18n();
  return (
    <div className="inline-flex overflow-hidden rounded-full border border-line text-[11px] font-semibold">
      <button
        type="button"
        className={cn(
          "px-2.5 py-1.5 transition-colors",
          lang === "en" ? "bg-primary text-primary-fg" : "text-muted hover:text-ink",
        )}
        onClick={() => setLang("en")}
      >
        EN
      </button>
      <button
        type="button"
        className={cn(
          "px-2.5 py-1.5 transition-colors",
          lang === "ms" ? "bg-primary text-primary-fg" : "text-muted hover:text-ink",
        )}
        onClick={() => setLang("ms")}
      >
        BM
      </button>
    </div>
  );
}
