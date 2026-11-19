import { getTranslations } from "next-intl/server";
import experienceData from "@/data/experience.json";
import type { ExperienceItem } from "@/lib/models/experience";
import styles from "./experience.module.scss";

const experience = experienceData as ExperienceItem[];

export default async function ExperienceSection() {
  const t = await getTranslations("Experience");

  return (
    <section id="experience" className={styles.experienceSection}>
      <h2>{t("title")}</h2>
      <p className={styles.subtitle}>{t("subtitle")}</p>

      <ol className={styles.timeline}>
        {experience.map((item) => (
          <li key={item.id} className={styles.item}>
            <div className={styles.content}>
              <div className={styles.heading}>
                <div>
                  <h3>{t(`items.${item.id}.role`)}</h3>
                  <p className={styles.company}>
                    {t(`items.${item.id}.company`)}
                  </p>
                </div>
                <div className={styles.meta}>
                  <span>{t(`items.${item.id}.period`)}</span>
                  {item.current && (
                    <span className={styles.current}>{t("current")}</span>
                  )}
                </div>
              </div>

              <p className={styles.description}>
                {t(`items.${item.id}.description`)}
              </p>

              <ul className={styles.tags} aria-label={t("technologies")}>
                {item.technologies.map((technology) => (
                  <li key={technology}>{technology}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
