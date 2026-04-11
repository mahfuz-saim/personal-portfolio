"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

import { SectionHeading } from "@/components/section-heading";

const aboutParagraphs = [
  "My work sits at the intersection of engineering depth, practical product thinking, and execution. I enjoy turning real-world pain points into reliable software across web, mobile, automation, and AI-assisted systems.",
  "Over time, I moved from isolated coding practice into practical delivery: startup products, automation systems, real-time applications, and hackathon builds where speed, clarity, and technical judgment all matter.",
  "Today, I'm especially motivated by backend-heavy systems, AI-assisted software, and scalable apps that still require strong UX thinking and ownership from idea to execution."
];

export function AboutSection() {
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
        threshold: 0.25,
        rootMargin: "0px 0px -8% 0px"
      }
    );

    observer.observe(sectionNode);

    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="section-padding">
      <div className="container grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <div className="grid gap-6">
          <SectionHeading
            eyebrow="About"
            title="A product-minded engineer shaped by problem solving, startups, and real software delivery."
          />

          <div className="surface p-7 md:p-9">
            <div className="grid gap-5 text-sm leading-7 text-muted-foreground md:text-base">
              {aboutParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>

        <div className="surface surface-glow w-full max-w-[360px] justify-self-center overflow-hidden border-white/15 p-4 md:p-5 lg:max-w-[420px]">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[24px] border border-white/15 bg-card/50">
            <div
              className={[
                "absolute inset-0 transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)]",
                isVisible ? "animate-portrait-rise" : "translate-y-full"
              ].join(" ")}
            >
              <Image
                src="/images/saim.png"
                alt="Portrait of Saim"
                fill
                className="object-cover object-center"
                sizes="(min-width: 1024px) 38vw, 100vw"
                priority
              />
            </div>

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/18 via-transparent to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}
