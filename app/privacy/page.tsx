import { privacyTranslations } from "@/app/_lib/translations";
import type { Language } from "@/app/_types";
import styles from "./page.module.css";

export default function PrivacyPage() {
  const lang: Language = "ja";
  const t = privacyTranslations[lang];

  return (
    <main className={styles.main}>
      <div className="container">
        <h1 className={styles.title}>{t.title}</h1>
        {t.sections.map((section, i) => (
          <section key={i} className={styles.section}>
            <h2 className={styles.heading}>{section.heading}</h2>
            {Array.isArray(section.content) ? (
              <ul className={styles.list}>
                {section.content.map((item, j) => (
                  <li key={j}>{item}</li>
                ))}
              </ul>
            ) : (
              <p className={styles.content}>{section.content}</p>
            )}
          </section>
        ))}
      </div>
    </main>
  );
}
