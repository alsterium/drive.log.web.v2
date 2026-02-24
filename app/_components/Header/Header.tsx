"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/app/_lib/languageContext";
import { getTranslations } from "@/app/_lib/translations";
import LanguageSwitcher from "@/app/_components/LanguageSwitcher/LanguageSwitcher";
import styles from "./Header.module.css";

export default function Header() {
  const { lang } = useLanguage();
  const t = getTranslations(lang);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}>
      <div className={styles.inner}>
        <Link href="/" className={styles.logo} onClick={closeMenu}>
          <Image src="/images/app-icon-placeholder.svg" width={32} height={32} alt="Drive.log" />
          <span className={styles.logoText}>Drive.log</span>
        </Link>

        <nav className={styles.navContainer} aria-label="Main navigation">
          <ul className={`${styles.nav} ${menuOpen ? styles.mobileOpen : ""}`}>
            <li>
              <a href="#about" className={styles.navLink} onClick={closeMenu}>
                {t.nav.about}
              </a>
            </li>
            <li>
              <a href="#features" className={styles.navLink} onClick={closeMenu}>
                {t.nav.features}
              </a>
            </li>
            <li>
              <a href="#pricing" className={styles.navLink} onClick={closeMenu}>
                {t.nav.pricing}
              </a>
            </li>
            <li>
              <a href="#download" className={styles.navLink} onClick={closeMenu}>
                {t.nav.download}
              </a>
            </li>
            <li>
              <LanguageSwitcher />
            </li>
          </ul>
        </nav>

        <button
          className={`${styles.hamburger} ${menuOpen ? styles.hamburgerOpen : ""}`}
          onClick={toggleMenu}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label="Toggle navigation menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  );
}
