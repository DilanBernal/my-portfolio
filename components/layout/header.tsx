"use client";

import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { useTransition, type ChangeEvent } from "react";
import { usePathname, useRouter } from "@/i18n/navigation";
import styles from "./header.module.scss";

export default function Header() {
  const locale = useLocale();
  const t = useTranslations("Header");
  const tA11y = useTranslations("Accessibility");
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  const handleLocaleChange = (event: ChangeEvent<HTMLSelectElement>) => {
    const nextLocale = event.target.value === "en" ? "en" : "es";

    startTransition(() => {
      router.replace(pathname, { locale: nextLocale });
    });
  };

  return (
    <header className={styles.header}>
      <nav className={styles.nav} aria-label={tA11y("mainNavigation")}>
        <div className={styles.brandBlock}>
          <span className={styles.brandMark}>
            <Image
              fill
              sizes="84px"
              src="/images/MyLogo.svg"
              alt="Dilan Bernal"
            />
          </span>
          <span className={styles.brandText}>{t("brand")}</span>
        </div>
        <div className={styles.menuBlock}>
          <ul className={styles.links}>
            <li>
              <a href="#about">{t("about")}</a>
            </li>
            <li>
              <a href="#projects">{t("projects")}</a>
            </li>
            <li>
              <a href="#experience">{t("experience")}</a>
            </li>
            <li>
              <a href="#contact">{t("contact")}</a>
            </li>
          </ul>
          <ul className={styles.languageSwitch}>
            <li>
              <select
                name="language"
                id="language-switch"
                aria-label={tA11y("language")}
                aria-busy={isPending}
                value={locale}
                onChange={handleLocaleChange}
              >
                <option value="es">Español</option>
                <option value="en">English</option>
              </select>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}
