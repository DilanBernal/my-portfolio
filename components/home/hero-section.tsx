"use client";

import { Mail } from "lucide-react";
import { BsGithub, BsLinkedin } from "react-icons/bs";
import { usePortfolioLocale } from "@/lib/locale-context";
import styles from './hero-section.module.scss';

export default function HeroSection() {
  const { messages } = usePortfolioLocale();
  const skillNames = messages.Home.heroSection.experiences;


  return (
    <article id="hero" className={styles.heroSection}>
      <h1 className="mt-5">
        Dilan Felipe <br />
        Bernal Castaño
      </h1>
      <div className={styles.heroCopy}>
        <p>
          {messages.Home.heroSection.greeting1}
          {messages.MyInfo.position} {messages.Home.heroSection.greeting2}{" "}
          {skillNames.join(", ")}
        </p>
      </div >
      <section className={styles.socialLinks}>
        <a href="https://co.linkedin.com/in/dilan-felipe-bernal-casta%C3%B1o-13795a302?trk=people-guest_people_search-card" className={`${styles.socialLinkContainer} ${styles.socialLinkContainerLinkedin}`} target="_blank" rel="noopener noreferrer">
          <span className={`${styles.socialLink} ${styles.socialLinkedin}`}>
            <BsLinkedin />
            {messages.Home.heroSection.social.linkedin}
          </span>
        </a>
        <a href="https://www.github.com/DilanBernal" target="_blank" rel="noopener noreferrer" className={styles.socialLinkContainer}>
          <span className={`${styles.socialLink} ${styles.socialGithub}`}>
            <BsGithub />
            {messages.Home.heroSection.social.github}
          </span>
        </a>
        <a href="mailto:dilanfbernalc@gmail.com" target="_blank" rel="noopener noreferrer" className={`${styles.socialLinkContainer} ${styles.socialLinkContainerEmail}`}>
          <span className={`${styles.socialLink} ${styles.socialMail}`}>
            <Mail />
            {messages.Home.heroSection.social.mail}
          </span>
        </a>
      </section>
      <span className={styles.heroSectionPhoto}>
        <span></span>
      </span>
    </article >
  );
}
