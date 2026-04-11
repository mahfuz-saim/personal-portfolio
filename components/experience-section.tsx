"use client";

import { useEffect, useRef, useState } from "react";
import { BriefcaseBusiness } from "lucide-react";

import { SectionHeading } from "@/components/section-heading";
import { experiences } from "@/lib/data";

export function ExperienceSection() {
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
        rootMargin: "0px 0px -8% 0px"
      }
    );

    observer.observe(sectionNode);

    return () => observer.disconnect();
  }, []);

  return (
    <section id="experience" ref={sectionRef} className="section-padding">
      <div className="container">
        <SectionHeading
          eyebrow="Experience"
          title="A timeline of leadership, startup building, mentoring, and industry exposure."
          description="This experience path blends startup execution, software services, education support, and professional training. The timeline highlights the roles that shaped how I build and lead."
        />

        <div className="relative mt-14">
          <div className="absolute bottom-0 left-1/2 top-0 hidden w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-accent/60 to-transparent lg:block" />

          <div className="space-y-4 lg:space-y-5 lg:-space-y-4">
            {experiences.map((item, index) => {
              const isLeft = index % 2 === 0;

              return (
                <div
                  key={`${item.company}-${item.title}`}
                  className="relative grid items-center gap-3 lg:grid-cols-[1fr_64px_1fr] lg:gap-0"
                >
                  <div
                    className={[
                      "surface surface-glow p-6 md:p-7",
                      isLeft ? "lg:col-start-1" : "lg:col-start-3",
                      isVisible
                        ? isLeft
                          ? "timeline-entry-left"
                          : "timeline-entry-right"
                        : isLeft
                          ? "lg:translate-x-[-72px] lg:translate-y-[18px] opacity-0"
                          : "lg:translate-x-[72px] lg:translate-y-[18px] opacity-0",
                      isLeft ? "lg:mr-2" : "lg:ml-2"
                    ].join(" ")}
                    style={{ animationDelay: `${index * 120}ms` }}
                  >
                    <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                      <div className="flex items-start gap-4">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
                          <BriefcaseBusiness className="h-5 w-5 text-accent" />
                        </div>
                        <div>
                          <p className="text-lg font-medium">{item.title}</p>
                          <p className="mt-1 text-sm text-secondary">{item.company}</p>
                        </div>
                      </div>
                      <div className="text-left md:text-right">
                        <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">{item.type}</p>
                        <p className="mt-2 text-sm font-medium text-foreground/90">{item.period}</p>
                      </div>
                    </div>

                    <p className="mt-5 text-sm leading-7 text-muted-foreground">{item.description}</p>
                  </div>

                  <div className="pointer-events-none absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 lg:block">
                    <span
                      className={[
                        "absolute top-1/2 h-px w-8 -translate-y-1/2",
                        isLeft
                          ? "right-1/2 bg-gradient-to-l from-accent/70 to-transparent"
                          : "left-1/2 bg-gradient-to-r from-accent/70 to-transparent"
                      ].join(" ")}
                    />
                    <span
                      className={[
                        "relative z-10 flex h-5 w-5 items-center justify-center rounded-full border border-accent/50 bg-background transition-opacity duration-500",
                        isVisible ? "timeline-node opacity-100" : "opacity-0"
                      ].join(" ")}
                    >
                      <span className="h-2.5 w-2.5 rounded-full bg-accent" />
                    </span>
                  </div>

                  <div className={isLeft ? "hidden lg:col-start-3 lg:block" : "hidden lg:col-start-1 lg:block"} />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
