"use client";

import Image from "next/image";
import styles from "./header.module.scss";
import { Locale, usePortfolioLocale } from "@/lib/locale-context";

export default function Header() {
  const { locale, messages, setLocale } = usePortfolioLocale();

  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        <div className={styles.brandBlock}>
          <span className={styles.brandMark}>
            <Image fill src={"/images/MyLogo.svg"} alt={"Dilan Logo"} />
          </span>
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
            <select
              name="language"
              id="language-switch"
              onChange={(e) => setLocale(e.target?.value as Locale)}
            >
              <option
                value="es"
                className={locale === "es" ? styles.active : ""}
              >
                Español
              </option>
              <option
                value="en"
                className={locale === "es" ? styles.active : ""}
              >
                English
              </option>
            </select>
            {/*<li>
              <button
                type="button"
                className={locale === "es" ? styles.active : ""}
                onClick={() => setLocale("es")}
              >
                Español
                <svg width={30} height={20} viewBox="0 0 30 20" fill="none">
                  <rect width={30} height={20} fill="#F5F5F5" />
                  <rect
                    width={1876}
                    height={988}
                    transform="translate(-1830 -172)"
                    fill="white"
                  />
                  <path d="M30 0H0V20H30V0Z" fill="#FFDA44" />
                  <path d="M30 15.1034H0V20H30V15.1034Z" fill="#D80027" />
                  <path d="M30 10H0V15.1034H30V10Z" fill="#0052B4" />
                </svg>
              </button>
            </li>

            <li>
              <button
                type="button"
                className={locale === "en" ? styles.active : ""}
                onClick={() => setLocale("en")}
              >
                English
                <svg width={30} height={20} viewBox="0 0 30 20" fill="none">
                  <rect width={30} height={20} fill="#F5F5F5" />
                  <rect
                    width={1876}
                    height={988}
                    transform="translate(-1562 -900)"
                    fill="white"
                  />
                  <path d="M30 0H0V20H30V0Z" fill="#F0F0F0" />
                  <path d="M30 2.49976H0V4.99951H30V2.49976Z" fill="#D80027" />
                  <path d="M30 7.49988H0V9.99964H30V7.49988Z" fill="#D80027" />
                  <path d="M30 12.4994H0V14.9991H30V12.4994Z" fill="#D80027" />
                  <path d="M30 17.4996H0V19.9994H30V17.4996Z" fill="#D80027" />
                  <path d="M15 0H0V10.7692H15V0Z" fill="#2E52B2" />
                  <path
                    d="M5.84916 4.41162L5.60758 5.15482H4.82617L5.45846 5.61389L5.21687 6.35703L5.84916 5.89795L6.48104 6.35703L6.23951 5.61389L6.8718 5.15482H6.09033L5.84916 4.41162Z"
                    fill="#F0F0F0"
                  />
                  <path
                    d="M6.09033 7.83676L5.84916 7.09363L5.60758 7.83676H4.82617L5.45846 8.2959L5.21687 9.03904L5.84916 8.5799L6.48104 9.03904L6.23951 8.2959L6.8718 7.83676H6.09033Z"
                    fill="#F0F0F0"
                  />
                  <path
                    d="M2.78766 7.83676L2.54643 7.09363L2.30484 7.83676H1.52344L2.15572 8.2959L1.91414 9.03904L2.54643 8.5799L3.17836 9.03904L2.93684 8.2959L3.569 7.83676H2.78766Z"
                    fill="#F0F0F0"
                  />
                  <path
                    d="M2.54643 4.41162L2.30484 5.15482H1.52344L2.15572 5.61389L1.91414 6.35703L2.54643 5.89795L3.17836 6.35703L2.93684 5.61389L3.569 5.15482H2.78766L2.54643 4.41162Z"
                    fill="#F0F0F0"
                  />
                  <path
                    d="M5.84916 1.72961L5.60758 2.47287H4.82617L5.45846 2.932L5.21687 3.67514L5.84916 3.216L6.48104 3.67514L6.23951 2.932L6.8718 2.47287H6.09033L5.84916 1.72961Z"
                    fill="#F0F0F0"
                  />
                  <path
                    d="M2.54643 1.72961L2.30484 2.47287H1.52344L2.15572 2.932L1.91414 3.67514L2.54643 3.216L3.17836 3.67514L2.93684 2.932L3.569 2.47287H2.78766L2.54643 1.72961Z"
                    fill="#F0F0F0"
                  />
                  <path
                    d="M9.15184 4.41162L8.91031 5.15482H8.12891L8.76113 5.61389L8.51967 6.35703L9.15184 5.89795L9.78383 6.35703L9.54225 5.61389L10.1745 5.15482H9.39312L9.15184 4.41162Z"
                    fill="#F0F0F0"
                  />
                  <path
                    d="M9.39312 7.83676L9.15184 7.09363L8.91031 7.83676H8.12891L8.76113 8.2959L8.51967 9.03904L9.15184 8.5799L9.78383 9.03904L9.54225 8.2959L10.1745 7.83676H9.39312Z"
                    fill="#F0F0F0"
                  />
                  <path
                    d="M12.6958 7.83676L12.4546 7.09363L12.213 7.83676H11.4316L12.0638 8.2959L11.8223 9.03904L12.4546 8.5799L13.0865 9.03904L12.8449 8.2959L13.4772 7.83676H12.6958Z"
                    fill="#F0F0F0"
                  />
                  <path
                    d="M12.4546 4.41162L12.213 5.15482H11.4316L12.0638 5.61389L11.8223 6.35703L12.4546 5.89795L13.0865 6.35703L12.8449 5.61389L13.4772 5.15482H12.6958L12.4546 4.41162Z"
                    fill="#F0F0F0"
                  />
                  <path
                    d="M9.15184 1.72961L8.91031 2.47287H8.12891L8.76113 2.932L8.51967 3.67514L9.15184 3.216L9.78383 3.67514L9.54225 2.932L10.1745 2.47287H9.39312L9.15184 1.72961Z"
                    fill="#F0F0F0"
                  />
                  <path
                    d="M12.4546 1.72961L12.213 2.47287H11.4316L12.0638 2.932L11.8223 3.67514L12.4546 3.216L13.0865 3.67514L12.8449 2.932L13.4772 2.47287H12.6958L12.4546 1.72961Z"
                    fill="#F0F0F0"
                  />
                </svg>
              </button>
            </li>*/}
          </ul>
        </div>
      </nav>
    </header>
  );
}
