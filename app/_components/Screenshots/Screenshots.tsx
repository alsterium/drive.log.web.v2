"use client";

import Image from "next/image";
import { useLanguage } from "@/app/_lib/languageContext";
import { getTranslations } from "@/app/_lib/translations";
import styles from "./Screenshots.module.css";

const SCREENSHOT_INDICES = [1, 2, 3, 4, 5, 6];

export default function Screenshots() {
  const { lang } = useLanguage();
  const t = getTranslations(lang).screenshots;

  return (
    <section id="screenshots" className={styles.section}>
      <div className="container">
        <h2 className={styles.title}>{t.sectionTitle}</h2>
      </div>
      <div className={styles.carousel} role="region" aria-label={t.sectionTitle}>
        {SCREENSHOT_INDICES.map((idx) => (
          <div key={idx} className={styles.slide}>
            <Image
              src={`/images/screenshot-${idx}-placeholder.svg`}
              alt={`Screenshot ${idx}`}
              width={390}
              height={844}
              className={styles.image}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
