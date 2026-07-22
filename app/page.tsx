import Header from "@/components/layout/header";
import HeroSection from "@/components/home/hero-section";
import AboutSection from "@/components/home/about";


export default function Home() {

  return (
    <main className="page-shell">
      <Header />
      <section id="portfolio" className="page-stack">
        <HeroSection />
        <AboutSection />
      </section>
    </main>
  );
}
