"use client";

import {
  Mail,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useState } from 'react';
import { useLocale } from 'next-intl';
import { BsGithub, BsLinkedin } from "react-icons/bs";
import styles from './hero-section.module.scss';

export default function HeroSection() {
  const t = useTranslations();
  const [skillNames, setSkillNames] = useState<string[]>([]);
  const locale = useLocale();

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const mod = await import(`../../messages/${locale}.json`);
        const skills = mod?.Home?.heroSection?.experiences;
        if (!mounted) return;
        if (Array.isArray(skills)) {
          setSkillNames(skills as string[]);
          console.log(skills);
        } else if (typeof skills === 'string') {
          setSkillNames([skills]);
          console.log([skills]);
        }
      } catch (err) {
        console.error('Could not load experiences from messages', err);
      }
    })();
    return () => {
      mounted = false;
    };
  }, [locale]);


  return (
    <article className={`container my-5 ${styles.heroSection}`}>
      <h1 className="mt-5">
        Dilan Felipe <br />
        Bernal Castaño
      </h1>
      <div className="row my-5">
        <p className="col">
          {t("Home.heroSection.greeting1")}
          {t("MyInfo.position")}
          {t("Home.heroSection.greeting2")} {skillNames.length > 0 ? skillNames.join(', ') : null}
        </p>
      </div >
      <section className={`row ${styles.socialLinks}`}>
        <a href="https://co.linkedin.com/in/dilan-felipe-bernal-casta%C3%B1o-13795a302?trk=people-guest_people_search-card" className={`${styles.socialLinkContainer} ${styles.socialLinkContainerLinkedin}`} target="_blank" rel="noopener noreferrer">
          <span className={`${styles.socialLink} ${styles.socialLinkedin}`}>
            <BsLinkedin />
            <i className="bi bi-linkedin"></i>
            {t("Home.heroSection.social.linkedin")}
          </span>
        </a>
        <a href="https://www.github.com/DilanBernal" target="_blank" rel="noopener noreferrer" className={styles.socialLinkContainer}>
          <span className={`${styles.socialLink} ${styles.socialGithub}`}>
            <BsGithub />
            {t("Home.heroSection.social.github")}
          </span>
        </a>
        <a href="mailto:dilanfbernalc@gmail.com" target="_blank" rel="noopener noreferrer" className={`${styles.socialLinkContainer} ${styles.socialLinkContainerEmail}`}>
          <span className={`${styles.socialLink} ${styles.socialMail}`}>
            <Mail />
            {t("Home.heroSection.social.mail")}
          </span>
        </a>
      </section>
      <span className={`mx-auto my-5 ${styles.heroSectionPhoto}`}><span></span></span>
    </article >
  );
}
