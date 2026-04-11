import { Trophy } from "lucide-react";

import { SectionHeading } from "@/components/section-heading";
import { achievements } from "@/lib/data";

export function AchievementsSection() {
  return (
    <section id="achievements" className="section-padding">
      <div className="container">
        <SectionHeading
          eyebrow="Achievements"
          title="Recognition earned through product execution, technical clarity, and competitive delivery."
          description="These highlights reflect the strongest external validation points in my journey so far, especially where software, product thinking, and execution came together under pressure."
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          {achievements.map((item) => (
            <article key={item.title} className="surface surface-glow p-7">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
                  <Trophy className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <p className="text-lg font-medium">{item.title}</p>
                  <p className="mt-1 text-sm text-secondary">{item.meta}</p>
                </div>
              </div>
              <p className="mt-5 text-sm leading-7 text-muted-foreground">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
