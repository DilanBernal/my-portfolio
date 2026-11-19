import { getTranslations } from "next-intl/server";
import skills from "@/data/skills.json";
import styles from "./about.module.scss";

type SkillItem = {
  name: string;
  level: number;
};

type LevelKey = "0" | "1" | "2";

const skillGroups = [
  { key: "frontendSkill", items: skills.skills.frontend.list },
  { key: "backend", items: skills.skills.backend.list },
  { key: "database", items: skills.skills.database.list },
  { key: "languages", items: skills.skills.programmingLanguages.list },
] as const;

const byLevelDesc = (a: SkillItem, b: SkillItem) => b.level - a.level;

function sortedSkillNames(list: SkillItem[]) {
  return [...list]
    .sort(byLevelDesc)
    .map((skill) => skill.name)
    .join(", ");
}

function levelKey(level: number): LevelKey {
  if (level >= 2) return "2";
  if (level === 1) return "1";
  return "0";
}

export default async function AboutSection() {
  const t = await getTranslations("Home.about");
  const tGlossary = await getTranslations("Glossary");
  const tInfo = await getTranslations("MyInfo");

  return (
    <section id="about" className={styles.aboutSection}>
      <h2>{t("title")}</h2>
      <p>
        {t("summary1.description", {
          university: tInfo("university.name"),
          frontend: sortedSkillNames(skills.skills.frontend.list),
          backend: sortedSkillNames(skills.skills.backend.list),
          database: sortedSkillNames(skills.skills.database.list),
        })}
      </p>
      <div className={styles.skillsGrid}>
        {skillGroups.map((group) => (
          <article key={group.key} className={styles.skillCard}>
            <h3>{t(`skillGroups.${group.key}`)}</h3>
            <ul>
              {[...group.items].sort(byLevelDesc).map((skill) => (
                <li key={skill.name}>
                  <strong>{skill.name}</strong>
                  <span>{tGlossary(levelKey(skill.level))}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <div className={styles.story}>
        <p>{t("summary2.description1")}.</p>
        <p>{t("summary2.description2")}.</p>
        <p>{t("summary2.description3")}.</p>
      </div>
    </section>
  );
}
