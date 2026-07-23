"use client";

import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import { Language } from "@/app/_types/index";

type LanguageContextType = {
  lang: Language;
  setLang: (lang: Language) => void;
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({
  children,
  initialLang,
}: {
  children: ReactNode;
  initialLang?: Language;
}) {
  const [lang, setLang] = useState<Language>(() => {
    if (typeof window === "undefined" || (process.env.NODE_ENV === "test" && initialLang)) {
      return initialLang || "ja";
    }

    const storedLang = localStorage.getItem("lang");
    return storedLang === "ja" || storedLang === "en" ? storedLang : initialLang || "ja";
  });

  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("lang", lang);
      document.documentElement.lang = lang;
    }
  }, [lang]);

  return <LanguageContext.Provider value={{ lang, setLang }}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
