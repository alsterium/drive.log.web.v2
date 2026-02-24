"use client";

import { useLanguage } from "@/app/_lib/languageContext";
import { getTranslations } from "@/app/_lib/translations";
import styles from "./DownloadCTA.module.css";

const APP_STORE_URL = "https://apps.apple.com/us/app/drive-log/id6748684990";

export default function DownloadCTA() {
  const { lang } = useLanguage();
  const t = getTranslations(lang).downloadCta;

  return (
    <section id="download" className={styles.section}>
      <div className="container">
        <div className={styles.inner}>
          <h2 className={styles.title}>{t.title}</h2>
          <div className={styles.badges}>
            <span className={styles.free}>{t.free}</span>
            <span className={styles.requirement}>{t.requirement}</span>
          </div>
          <a
            href={APP_STORE_URL}
            className={styles.btn}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.btn}
          >
            {t.btn}
          </a>
        </div>
      </div>
    </section>
  );
}
