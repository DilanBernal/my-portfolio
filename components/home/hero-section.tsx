"use client";

import { usePortfolioLocale } from "@/lib/locale-context";
import s from "./hero-section.module.scss";
import Image from "next/image";
import socialItems from "@/data/social-items.json";
import type { SocialItem } from "@/lib/models/social-item";
import DinamicIcon from "../util/dynamic-icon";

export default function HeroSection() {
  const { messages } = usePortfolioLocale();
  const skillNames = messages.Home.heroSection.experiences;
  console.log(Array.from(messages.Home.heroSection.social as any));

  return (
    <article id="hero" className={s.heroSection}>
      <h1 className="mt-5">
        Dilan Felipe <br />
        Bernal Castaño
      </h1>
      <div className={s.heroCopy}>
        <p>
          {messages.Home.heroSection.greeting1}
          {messages.MyInfo.position} {messages.Home.heroSection.greeting2}{" "}
          {skillNames.join(", ")}.
        </p>
      </div>

      <div className={s.heroSectionPhoto}>
        <Image fill src={"/images/My-Photo.png"} alt={"Foto de Dilan"}></Image>
      </div>
      <section className={s.socialLinks}>
        {socialItems.map((item: SocialItem) => (
          <>
            <a
              href={item.info.link}
              className={`${s.socialLinkContainer}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span
                className={`${s.socialLink}`}
                style={{ backgroundColor: item.info.color }}
              >
                <DinamicIcon icon={item.info.icon} width={19} color="#fff" />
                {messages.Home.heroSection.social[item.name]}
              </span>
            </a>
          </>
        ))}
      </section>
    </article>
  );
}
