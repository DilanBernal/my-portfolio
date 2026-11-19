import { ArrowUpRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { BsGithub } from "react-icons/bs";
import projectsData from "@/data/projects.json";
import type { Project } from "@/lib/models/project";
import styles from "./projects.module.scss";

const projects = projectsData as Project[];

export default async function ProjectsSection() {
  const t = await getTranslations("Projects");

  return (
    <section id="projects" className={styles.projectsSection}>
      <h2>{t("title")}</h2>
      <p className={styles.subtitle}>{t("subtitle")}</p>

      <div className={styles.grid}>
        {projects.map((project, index) => (
          <article key={project.id} className={styles.card}>
            <div className={styles.cardHeader}>
              <h3>{t(`items.${project.id}.name`)}</h3>
              <span className={styles.cardIndex} aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>

            <p>{t(`items.${project.id}.description`)}</p>

            <ul className={styles.tags} aria-label={t("technologies")}>
              {project.technologies.map((technology) => (
                <li key={technology}>{technology}</li>
              ))}
            </ul>

            {(project.repository || project.demo) && (
              <div className={styles.links}>
                {project.repository && (
                  <a
                    href={project.repository}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <BsGithub aria-hidden="true" />
                    {t("viewCode")}
                  </a>
                )}
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ArrowUpRight size={16} aria-hidden="true" />
                    {t("viewDemo")}
                  </a>
                )}
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
