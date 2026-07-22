"use client";

import styles from "./about.module.scss";
import { usePortfolioLocale } from "@/lib/locale-context";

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
      items: messages.MyInfo.skills.frontend,
    },
    {
      label: "Backend",
      items: messages.MyInfo.skills.backend,
    },
    {
      label: "Database",
      items: messages.MyInfo.skills.database,
    },
    {
      label: "Languages",
      items: messages.MyInfo.skills.programmingLanguages,
    },
  ];

  return (
    <section id="about" className={styles.aboutSection}>
      <h2>{messages.Home.about.title}</h2>
      <p>
        {messages.Home.about.summary1.description1} {messages.MyInfo.university.name} {messages.Home.about.summary1.description2} {messages.MyInfo.university.extra} {messages.MyInfo.university.status}. {messages.Home.about.summary1.description3} {formatSkillList(messages.MyInfo.skills.frontend)}. {messages.Home.about.summary1.description4} {formatSkillList(messages.MyInfo.skills.backend)}. {messages.Home.about.summary1.description5} {formatSkillList(messages.MyInfo.skills.database)}. {messages.Home.about.summary1.description6}
      </p>
      <div className={styles.skillsGrid}>
        {skillGroups.map((group) => (
          <article key={group.label} className={styles.skillCard}>
            <h3>{group.label}</h3>
            <ul>
              {group.items.map((skill) => (
                <li key={skill.name}>
                  <strong>{skill.name}</strong>
                  <span>{skill.level}</span>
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