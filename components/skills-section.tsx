/* eslint-disable @next/next/no-img-element */
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { skillGroups } from "@/lib/data";
import { cn } from "@/lib/utils";

export function SkillsSection() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionHeading
          index="04"
          eyebrow="Tech stack"
          title={
            <>
              A <span className="gradient-text">full-stack toolkit</span> sharpened by shipping.
            </>
          }
          description="Chosen for reliability and speed: typed end-to-end, real-time where it matters, and AI where it genuinely helps."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {skillGroups.map((group, groupIndex) => (
            <Reveal key={group.title} delay={groupIndex * 0.08} className="card overflow-hidden">
              <div className="flex items-center justify-between border-b border-border px-5 py-3">
                <h3 className="font-display text-base font-semibold">{group.title}</h3>
                <span className="font-mono text-xs text-muted-foreground">
                  <span className="text-primary">$</span> stack --{group.command}
                </span>
              </div>
              <ul className="grid grid-cols-3 gap-px bg-border sm:grid-cols-3">
                {group.items.map((skill) => (
                  <li
                    key={skill.name}
                    className="group flex flex-col items-center justify-center gap-2.5 bg-card px-3 py-5 transition-colors hover:bg-muted"
                  >
                    <img
                      src={skill.logo}
                      alt=""
                      width={32}
                      height={32}
                      loading="lazy"
                      className={cn(
                        "h-8 w-8 object-contain transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-110",
                        skill.invertOnDark && "dark:invert"
                      )}
                    />
                    <span className="text-center font-mono text-xs text-muted-foreground transition-colors group-hover:text-foreground">
                      {skill.name}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
