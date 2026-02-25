"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/app/_lib/languageContext";
import { getTranslations } from "@/app/_lib/translations";
import type { ShowcaseFeature } from "@/app/_types";
import styles from "./FeatureShowcase.module.css";
const CYCLE_INTERVAL_MS = 3000;

interface FeatureItemProps {
  feature: ShowcaseFeature;
  index: number;
}

function FeatureItem({ feature, index }: FeatureItemProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [visible, setVisible] = useState(true);
  const [inView, setInView] = useState(false);
  const itemRef = useRef<HTMLDivElement>(null);

  const imageCount = feature.imageIndexes.length;

  useEffect(() => {
    if (imageCount <= 1) return;

    const timer = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setCurrentImageIndex((prev) => (prev + 1) % imageCount);
        setVisible(true);
      }, 300);
    }, CYCLE_INTERVAL_MS);

    return () => clearInterval(timer);
  }, [imageCount]);


  useEffect(() => {
    const el = itemRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const imageIndex = feature.imageIndexes[currentImageIndex];

  return (
    <div ref={itemRef} className={`${styles.item} ${index % 2 === 1 ? styles.reversed : ""} ${inView ? styles.itemVisible : ""}`}>
      <div className={styles.imageColumn}>
        <div className={styles.imageWrap}>
          <div className={styles.screen}>
            <Image
              src={`/images/feature-${imageIndex + 1}.webp`}
              alt={feature.title}
              width={390}
              height={844}
              className={`${styles.image} ${visible ? styles.imageVisible : styles.imageHidden}`}
            />
          </div>
        </div>
        {imageCount > 1 && (
          <div className={styles.dots}>
            {feature.imageIndexes.map((_, dotIndex) => (
              <span
                key={dotIndex}
                className={`${styles.dot} ${dotIndex === currentImageIndex ? styles.dotActive : ""}`}
              />
            ))}
          </div>
        )}
      </div>
      <div className={styles.content}>
        <span className={styles.number}>{String(index + 1).padStart(2, "0")}</span>
        <h3 className={styles.featureTitle}>{feature.title}</h3>
        <p className={styles.featureDesc}>{feature.description}</p>
      </div>
    </div>
  );
}
export default function FeatureShowcase() {
  const { lang } = useLanguage();
  const t = getTranslations(lang).featureShowcase;
  return (
    <section id="showcase" className={styles.section}>
      <div className="container">
        <h2 className={styles.title}>{t.sectionTitle}</h2>
        <div className={styles.list}>
          {t.features.map((feature, i) => (
            <FeatureItem key={i} feature={feature} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
