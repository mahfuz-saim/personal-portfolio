import { AboutSection } from "@/components/about-section";
import { AchievementsSection } from "@/components/achievements-section";
import { ContactCard } from "@/components/contact-card";
import { ExperienceSection } from "@/components/experience-section";
import { HeroSection } from "@/components/hero-section";
import { ProjectsSection } from "@/components/projects-section";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SkillsSection } from "@/components/skills-section";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="min-h-screen overflow-x-clip">
        <HeroSection />
        <AboutSection />
        <AchievementsSection />
        <ProjectsSection />
        <ExperienceSection />
        <SkillsSection />
        <section id="contact" className="section">
          <div className="container">
            <ContactCard />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
