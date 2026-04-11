"use client";

import { useEffect, useState } from "react";

type SkillGroupProps = {
  title: string;
  level: string;
  items: {
    name: string;
    expertise: number;
  }[];
  isVisible: boolean;
};

export function SkillGroup({ title, level, items, isVisible }: SkillGroupProps) {
  const [animatedValues, setAnimatedValues] = useState(items.map(() => 0));

  useEffect(() => {
    if (!isVisible) {
      return;
    }

    let frameId = 0;
    let startTime: number | null = null;
    const duration = 1100;

    const tick = (timestamp: number) => {
      if (startTime === null) {
        startTime = timestamp;
      }

      const progress = Math.min((timestamp - startTime) / duration, 1);
      const easedProgress = 1 - Math.pow(1 - progress, 3);

      setAnimatedValues(items.map((skill) => Math.round(skill.expertise * easedProgress)));

      if (progress < 1) {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    frameId = window.requestAnimationFrame(tick);

    return () => window.cancelAnimationFrame(frameId);
  }, [isVisible, items]);

  return (
    <article className="surface p-6">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-lg font-semibold">{title}</p>
          <p className="mt-1 text-sm text-muted-foreground">{level}</p>
        </div>
        <span className="rounded-full border border-white/10 px-3 py-1 text-xs uppercase tracking-[0.16em] text-secondary">
          Expertise
        </span>
      </div>

      <div className="mt-6 space-y-4">
        {items.map((skill, index) => (
          <div key={skill.name}>
            <div className="mb-2 flex items-center justify-between text-sm">
              <span>{skill.name}</span>
              <span className="text-muted-foreground">{animatedValues[index]}%</span>
            </div>
            <div className="h-2 rounded-full bg-white/10">
              <div
                className="h-2 rounded-full bg-[linear-gradient(90deg,hsl(var(--secondary)),hsl(var(--accent)))] transition-[width] duration-700 ease-out"
                style={{ width: `${animatedValues[index]}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </article>
  );
}
