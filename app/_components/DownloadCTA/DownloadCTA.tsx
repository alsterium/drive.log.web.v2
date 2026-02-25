"use client";
import Image from "next/image";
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
            <Image
              src="/images/white.svg"
              alt={t.btn}
              width={160}
              height={54}
              className={styles.badgeWhite}
            />
            <Image
              src="/images/black.svg"
              alt={t.btn}
              width={160}
              height={54}
              className={styles.badgeBlack}
            />
          </a>
        </div>
      </div>
    </section>
  );
}