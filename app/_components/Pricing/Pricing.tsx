"use client";

import { useLanguage } from "@/app/_lib/languageContext";
import { getTranslations } from "@/app/_lib/translations";
import styles from "./Pricing.module.css";

export default function Pricing() {
  const { lang } = useLanguage();
  const t = getTranslations(lang).pricing;

  return (
    <section id="pricing" className={styles.section}>
      <div className="container">
        <h2 className={styles.title}>{t.sectionTitle}</h2>
        <div className={styles.grid}>
          {t.plans.map((plan, i) => (
            <div key={i} className={`${styles.card} ${plan.highlighted ? styles.highlighted : ""}`}>
              {plan.highlighted && (
                <div className={styles.badge}>{lang === "ja" ? "おすすめ" : "Recommended"}</div>
              )}
              <div className={styles.header}>
                <h3 className={styles.planName}>{plan.name}</h3>
                <div className={styles.priceRow}>
                  <span className={styles.price}>{plan.price}</span>
                  {plan.period && <span className={styles.period}>/{plan.period}</span>}
                </div>
                {plan.trial && <p className={styles.trial}>{plan.trial}</p>}
              </div>
              <ul className={styles.features}>
                {plan.features.map((f, j) => (
                  <li key={j} className={styles.feature}>
                    <span className={styles.checkIcon} aria-hidden="true">
                      ✓
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
              {/* <a */}
              {/*   href="https://apps.apple.com/us/app/drive-log/id6748684990" */}
              {/*   className={`${styles.cta} ${plan.highlighted ? styles.ctaPrimary : styles.ctaSecondary}`} */}
              {/*   target="_blank" */}
              {/*   rel="noopener noreferrer" */}
              {/* > */}
              {/*   {plan.cta} */}
              {/* </a> */}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
