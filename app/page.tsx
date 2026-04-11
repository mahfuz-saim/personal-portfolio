import { AchievementsSection } from "@/components/achievements-section";
import { AboutSection } from "@/components/about-section";
import { ContactCard } from "@/components/contact-card";
import { ExperienceSection } from "@/components/experience-section";
import { HeroSection } from "@/components/hero-section";
import { ProjectsSection } from "@/components/projects-section";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { SkillsSection } from "@/components/skills-section";

export default function Home() {
  return (
    <main id="top" className="min-h-screen">
      <SiteHeader />
      <HeroSection />
      <AboutSection />
      <AchievementsSection />
      <ProjectsSection />
      <SkillsSection />
      <ExperienceSection />

      <section id="contact" className="section-padding">
        <div className="container">
          <ContactCard />
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
