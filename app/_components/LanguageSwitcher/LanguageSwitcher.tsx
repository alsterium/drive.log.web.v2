"use client";

import React from "react";
import { useLanguage } from "@/app/_lib/languageContext";
import styles from "./LanguageSwitcher.module.css";
import { Language } from "@/app/_types/index";

export default function LanguageSwitcher() {
  const { lang, setLang } = useLanguage();

  return (
    <div className={styles.container}>
      <button
        type="button"
        className={`${styles.button} ${lang === "ja" ? styles.active : ""}`}
        onClick={() => setLang("ja")}
        aria-pressed={lang === "ja"}
        aria-label="Switch to Japanese"
      >
        JP
      </button>
      <button
        type="button"
        className={`${styles.button} ${lang === "en" ? styles.active : ""}`}
        onClick={() => setLang("en")}
        aria-pressed={lang === "en"}
        aria-label="Switch to English"
      >
        EN
      </button>
    </div>
  );
}
