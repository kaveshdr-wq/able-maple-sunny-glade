import { useI18n } from "@/lib/language";
import { cn } from "@/lib/utils";

export function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" className={cn("size-9", className)} aria-hidden>
      <rect width="36" height="36" rx="10" className="fill-primary" />
      <path
        d="M11 25.5V10.5h3.2l5.1 8.6 1.7-2.7V10.5H24v15h-3.2l-5.2-8.8-1.6 2.6v6.2H11z"
        className="fill-primary-fg"
      />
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
