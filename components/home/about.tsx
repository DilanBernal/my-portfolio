"use client";

import styles from "./about.module.scss";
import { usePortfolioLocale } from "@/lib/locale-context";
import skills from "@/data/skills.json";

type SkillEntry = {
  name: string;
  level: string;
};

function formatSkillList(skills: SkillEntry[]) {
  return skills.map((skill) => `${skill.name} ${skill.level}`).join(", ");
}

export default function AboutSection() {
  const { messages } = usePortfolioLocale();
  const skillGroups = [
    {
      label: "Frontend",
      items: skills.skills.frontend,
    },
    {
      label: "Backend",
      items: skills.skills.backend,
    },
    {
      label: "Database",
      items: skills.skills.database,
    },
    {
      label: "Languages",
      items: skills.skills.programmingLanguages,
    },
  ];

  return (
    <section id="about" className={styles.aboutSection}>
      <h2>{messages.Home.about.title}</h2>
      <p>
        {messages.Home.about.summary1.description
          .replace("{MyInfo.university}", messages.MyInfo.university.name)
          .replace(
            "{MyInfo.skills.frontend}",
            [...skills.skills.frontend.list]
              .sort((a, b) => b.level - a.level)
              .map((x) => x.name)
              .join(", "),
          )
          .replace(
            "{MyInfo.skills.backend}",
            [...skills.skills.backend.list]
              .sort((a, b) => b.level + a.level)
              .map((x) => x.name)
              .join(", "),
          )
          .replace(
            "{MyInfo.skills.database}",
            [...skills.skills.database.list]
              .sort((a, b) => b.level - a.level)
              .map((x) => x.name)
              .join(", "),
          )}
      </p>
      <div className={styles.skillsGrid}>
        {skillGroups.map((group) => (
          <article key={group.label} className={styles.skillCard}>
            <h3>{group.label}</h3>
            <ul>
              {group.items.list
                .sort((a, b) => b.level - a.level)
                .map((skill) => (
                  <li key={skill.name}>
                    <strong>{skill.name}</strong>
                    <span>{(messages.Glossary as any)[Number(skill.level)]}</span>
                  </li>
                ))}
            </ul>
          </article>
        ))}
      </div>
      <div className={styles.story}>
        <p>{messages.Home.about.summary2.description1}.</p>
        <p>{messages.Home.about.summary2.description2}.</p>
        <p>{messages.Home.about.summary2.description3}.</p>
      </div>
    </section>
  );
}
