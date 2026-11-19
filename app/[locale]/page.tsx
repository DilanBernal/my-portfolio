import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import HeroSection from "@/components/home/hero-section";
import AboutSection from "@/components/home/about";
import ProjectsSection from "@/components/home/projects";
import ExperienceSection from "@/components/home/experience";
import ContactSection from "@/components/home/contact";

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  return (
    <main id="main-content" tabIndex={-1} className="page-shell">
      <div className="page-stack">
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <ExperienceSection />
        <ContactSection />
      </div>
    </main>
  );
}
