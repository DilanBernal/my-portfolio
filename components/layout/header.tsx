"use client";

import styles from "./header.module.scss";
import { usePortfolioLocale } from "@/lib/locale-context";

export default function Header() {
  const { locale, messages, setLocale } = usePortfolioLocale();

  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        <div className={styles.brandBlock}>
          <span className={styles.brandMark}>D</span>
          <span className={styles.brandText}>Software Developer</span>
        </div>
        <div className={styles.menuBlock}>
          <ul className={styles.links}>
            <li>
              <a href="#about">{messages.Header.about}</a>
            </li>
            <li>
              <a href="#portfolio">{messages.Header.portfolio}</a>
            </li>
          </ul>
          <ul className={styles.languageSwitch}>
            <li>
              <button type="button" className={locale === "es" ? styles.active : ""} onClick={() => setLocale("es")}>
                Español 🇨🇴
              </button>
            </li>
            <li>
              <button type="button" className={locale === "en" ? styles.active : ""} onClick={() => setLocale("en")}>
                English 🇺🇸
              </button>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}