import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { DICT, type Lang, type Msg } from "@/lib/i18n";

type Ctx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: Msg) => string;
};

const LanguageContext = createContext<Ctx | null>(null);
const KEY = "kaveshmed_lang";

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    const stored = localStorage.getItem(KEY);
    if (stored === "ms" || stored === "en") setLangState(stored);
  }, []);

  const setLang = (l: Lang) => {
    setLangState(l);
    localStorage.setItem(KEY, l);
    document.documentElement.lang = l === "ms" ? "ms" : "en";
  };

  const value = useMemo<Ctx>(
    () => ({
      lang,
      setLang,
      t: (key) => DICT[lang][key] ?? DICT.en[key] ?? key,
    }),
    [lang],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useI18n must be used within LanguageProvider");
  return ctx;
}
