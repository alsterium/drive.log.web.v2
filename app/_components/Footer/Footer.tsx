"use client";

import Link from "next/link";
import { useLanguage } from "@/app/_lib/languageContext";
import { getTranslations } from "@/app/_lib/translations";
import styles from "./Footer.module.css";

const SUPPORT_URL = "https://apps.apple.com/us/app/drive-log/id6748684990";

export default function Footer() {
  const { lang } = useLanguage();
  const t = getTranslations(lang).footer;

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.inner}>
          <p className={styles.copyright}>{t.copyright}</p>
          <nav className={styles.nav} aria-label="Footer navigation">
            <Link href="/privacy" className={styles.link}>
              {t.privacy}
            </Link>
            <Link href="/terms" className={styles.link}>
              {t.terms}
            </Link>
            <a href={SUPPORT_URL} className={styles.link} target="_blank" rel="noopener noreferrer">
              {t.support}
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
