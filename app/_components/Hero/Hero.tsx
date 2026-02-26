"use client";

import Image from "next/image";
import { useLanguage } from "@/app/_lib/languageContext";
import { getTranslations } from "@/app/_lib/translations";
import styles from "./Hero.module.css";

export default function Hero() {
  const { lang } = useLanguage();
  const t = getTranslations(lang).hero;

  return (
    <section id="about" className={styles.hero}>
      <div className={`container ${styles.content}`}>
        <div className={styles.text}>
          <h1 className={styles.tagline}>{t.tagline}</h1>
          <p className={styles.description}>{t.description}</p>
          <a
            href="https://apps.apple.com/us/app/drive-log/id6748684990"
            className={styles.appStoreBtn}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.downloadBtn}
          >
            <Image
              src="/images/black.svg"
              alt={t.downloadBtn}
              width={160}
              height={54}
              className={styles.badgeLight}
              priority
            />
            <Image
              src="/images/white.svg"
              alt={t.downloadBtn}
              width={160}
              height={54}
              className={styles.badgeDark}
              priority
            />
          </a>
          <p className={styles.badge}>{t.badge}</p>
        </div>
        <div className={styles.screenshot}>
          <div className={styles.screen}>
            <video autoPlay loop muted playsInline className={styles.screenshotVideo}>
              <source src="/images/hero.webm" type="video/webm" />
            </video>
          </div>
        </div>
      </div>
    </section>
  );
}
