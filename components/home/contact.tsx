import { Mail } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { socialItems } from "@/lib/social-items";
import { siteConfig } from "@/lib/site";
import DinamicIcon from "../util/dynamic-icon";
import styles from "./contact.module.scss";

const contactSocials = socialItems.filter((item) => item.name !== "mail");

export default async function ContactSection() {
  const t = await getTranslations("Contact");
  const tSocial = await getTranslations("Home.heroSection");
  const tA11y = await getTranslations("Accessibility");

  return (
    <section id="contact" className={styles.contactSection}>
      <div className={styles.card}>
        <p className={styles.eyebrow}>{t("eyebrow")}</p>
        <h2>{t("title")}</h2>
        <p className={styles.subtitle}>{t("subtitle")}</p>

        <div className={styles.actions}>
          <a
            className={styles.primaryAction}
            href={`mailto:${siteConfig.email}`}
          >
            <Mail size={18} aria-hidden="true" />
            {t("cta")}
          </a>
        </div>

        <p className={styles.email}>
          <span>{t("emailLabel")}:</span> {siteConfig.email}
        </p>

        <ul className={styles.socials} aria-label={tA11y("socialLinks")}>
          {contactSocials.map((item) => {
            const label = tSocial(`social.${item.name}`);

            return (
              <li key={item.name}>
                <a
                  href={item.info.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={label}
                >
                  <DinamicIcon
                    icon={item.info.icon}
                    width={18}
                    color="#fff"
                  />
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
