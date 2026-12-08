import { Award, Trophy } from "lucide-react";

import { Reveal } from "@/components/reveal";
import { achievements } from "@/lib/data";

export function AchievementsSection() {
  return (
    <section id="achievements" aria-label="Achievements" className="pb-8">
      <div className="container grid gap-5 lg:grid-cols-2">
        {achievements.map((item, index) => {
          const Icon = index === 0 ? Trophy : Award;
          return (
            <Reveal
              key={item.title}
              delay={index * 0.1}
              className="card gradient-border group relative overflow-hidden p-7 md:p-8"
            >
              <div
                aria-hidden
                className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gradient-to-br from-primary/25 to-accent/25 blur-3xl transition-opacity duration-500 group-hover:opacity-100 md:opacity-60"
              />
              <div className="relative flex items-start justify-between gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-amber-300 to-orange-500 text-white shadow-[0_10px_30px_-8px_rgb(245_158_11/0.6)]">
                  <Icon className="h-6 w-6" />
                </span>
                <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 font-mono text-xs font-medium text-amber-600 dark:text-amber-300">
                  {item.place}
                </span>
              </div>
              <h3 className="relative mt-6 text-xl font-semibold md:text-2xl">{item.title}</h3>
              <p className="relative mt-1 font-mono text-xs text-primary">{item.meta}</p>
              <p className="relative mt-4 text-[15px] leading-7 text-muted-foreground">{item.description}</p>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
