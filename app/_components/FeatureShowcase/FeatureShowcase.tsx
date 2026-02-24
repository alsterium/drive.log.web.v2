"use client";

import Image from "next/image";
import { useLanguage } from "@/app/_lib/languageContext";
import { getTranslations } from "@/app/_lib/translations";
import styles from "./FeatureShowcase.module.css";

export default function FeatureShowcase() {
  const { lang } = useLanguage();
  const t = getTranslations(lang).featureShowcase;

  return (
    <section id="showcase" className={styles.section}>
      <div className="container">
        <h2 className={styles.title}>{t.sectionTitle}</h2>
        <div className={styles.list}>
          {t.features.map((feature, i) => (
            <div key={i} className={`${styles.item} ${i % 2 === 1 ? styles.reversed : ""}`}>
              <div className={styles.imageWrap}>
                <div className={styles.screen}>
                  <Image
                    src={`/images/feature-${feature.imageIndex + 1}.webp`}
                    alt={feature.title}
                    width={390}
                    height={844}
                    className={styles.image}
                  />
                </div>
              </div>
              <div className={styles.content}>
                <span className={styles.number}>{String(i + 1).padStart(2, "0")}</span>
                <h3 className={styles.featureTitle}>{feature.title}</h3>
                <p className={styles.featureDesc}>{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
