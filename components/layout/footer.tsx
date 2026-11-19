import { ArrowUp } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { socialItems } from "@/lib/social-items";
import { siteConfig } from "@/lib/site";
import DinamicIcon from "../util/dynamic-icon";
import styles from "./footer.module.scss";

export default async function Footer() {
  const t = await getTranslations("Footer");
  const tSocial = await getTranslations("Home.heroSection");
  const tA11y = await getTranslations("Accessibility");

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.copyBlock}>
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. {t("rights")}
          </p>
          <p className={styles.builtWith}>
            {t("builtWith")}{" "}
            <a
              href="https://nextjs.org"
              target="_blank"
              rel="noopener noreferrer"
            >
              Next.js
            </a>
          </p>
        </div>

        <ul className={styles.socials} aria-label={tA11y("socialLinks")}>
          {socialItems.map((item) => {
            const label = tSocial(`social.${item.name}`);
            const isExternal = item.info.link.startsWith("http");

            return (
              <li key={item.name}>
                <a
                  href={item.info.link}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  aria-label={label}
                  title={label}
                >
                  <DinamicIcon
                    icon={item.info.icon}
                    width={17}
                    color="#fff"
                  />
                </a>
              </li>
            );
          })}
        </ul>

        <a className={styles.backToTop} href="#hero">
          <ArrowUp size={16} aria-hidden="true" />
          {t("backToTop")}
        </a>
      </div>
    </footer>
  );
}
