"use client";

import { useLanguage } from "@/app/_lib/languageContext";
import { getTranslations } from "@/app/_lib/translations";
import styles from "./CoreFeatures.module.css";

const RecordingIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    width="24"
    height="24"
    fill="currentColor"
  >
    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
  </svg>
);

const EditingIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    width="24"
    height="24"
    fill="currentColor"
  >
    <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" />
  </svg>
);

const AnalyticsIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    width="24"
    height="24"
    fill="currentColor"
  >
    <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2v-3h2v3zm4 0h-2v-5h2v5z" />
  </svg>
);

const ICONS = [RecordingIcon, EditingIcon, AnalyticsIcon];

export default function CoreFeatures() {
  const { lang } = useLanguage();
  const t = getTranslations(lang).coreFeatures;

  return (
    <section id="features" className={styles.section}>
      <div className="container">
        <h2 className={styles.title}>{t.sectionTitle}</h2>
        <div className={styles.grid}>
          {t.features.map((feature, i) => {
            const Icon = ICONS[i];
            return (
              <article key={i} className={styles.card} style={{ animationDelay: `${i * 0.15}s` }}>
                <div className={styles.icon} aria-hidden="true">
                  {Icon && <Icon />}
                </div>
                <h3 className={styles.cardTitle}>{feature.title}</h3>
                <p className={styles.cardDesc}>{feature.description}</p>
                <ul className={styles.bullets}>
                  {feature.bullets.map((b, j) => (
                    <li key={j}>{b}</li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
