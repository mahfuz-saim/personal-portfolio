"use client";

import { SectionHeading } from "@/components/section-heading";
import { SkillGroup } from "@/components/skill-group";
import { skillGroups } from "@/lib/data";

export function SkillsSection() {
  return (
    <section id="skills" className="section-padding">
      <div className="container">
        <SectionHeading
          eyebrow="Skills"
          title="A balanced stack across frontend, backend, mobile, and problem solving."
          description="My toolkit is shaped by shipping products, building startup software, and solving implementation-heavy problems across web, mobile, APIs, automation, and real-time systems."
        />

        <div className="mt-12 space-y-10">
          {skillGroups.map((group) => (
            <SkillGroup
              key={group.title}
              title={group.title}
              items={group.items}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
