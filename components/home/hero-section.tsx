import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { socialItems } from "@/lib/social-items";
import DinamicIcon from "../util/dynamic-icon";
import s from "./hero-section.module.scss";

export default async function HeroSection() {
  const t = await getTranslations("Home.heroSection");
  const tInfo = await getTranslations("MyInfo");
  const tA11y = await getTranslations("Accessibility");
  const experiences = t.raw("experiences") as string[];

  return (
    <article id="hero" className={s.heroSection}>
      <h1 className="mt-5">
        Dilan Felipe <br />
        Bernal Castaño
      </h1>
      <div className={s.heroCopy}>
        <p>
          {t("greeting1")}
          {tInfo("position")} {t("greeting2")} {experiences.join(", ")}.
        </p>
      </div>

      <div className={s.heroSectionPhoto}>
        <Image
          fill
          priority
          sizes="(max-width: 900px) 70vw, 280px"
          src="/images/My-Photo.png"
          alt="Dilan Felipe Bernal Castaño"
        />
      </div>
      <section className={s.socialLinks} aria-label={tA11y("socialLinks")}>
        {socialItems.map((item, index) => {
          const label = t(`social.${item.name}`);

          return (
            <a
              key={`${item.name}-${index}`}
              href={item.info.link}
              className={s.socialLinkContainer}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span
                className={s.socialLink}
                style={{ backgroundColor: item.info.color }}
              >
                <DinamicIcon icon={item.info.icon} width={19} color="#fff" />
                {label}
              </span>
            </a>
          );
        })}
      </section>
    </article>
  );
}
