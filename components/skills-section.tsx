"use client";

import { useEffect, useRef, useState } from "react";

import { SectionHeading } from "@/components/section-heading";
import { SkillGroup } from "@/components/skill-group";
import { skillGroups } from "@/lib/data";

export function SkillsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const sectionNode = sectionRef.current;

    if (!sectionNode) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.2,
        rootMargin: "0px 0px -10% 0px"
      }
    );

    observer.observe(sectionNode);

    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" ref={sectionRef} className="section-padding">
      <div className="container">
        <SectionHeading
          eyebrow="Skills"
          title="A balanced stack across frontend, backend, mobile, and problem solving."
          description="My toolkit is shaped by shipping products, building startup software, and solving implementation-heavy problems across web, mobile, APIs, automation, and real-time systems."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {skillGroups.map((group) => (
            <SkillGroup
              key={group.title}
              title={group.title}
              level={group.level}
              items={group.items}
              isVisible={isVisible}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
