"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { MapPin } from "lucide-react";

import { SectionHeading } from "@/components/section-heading";
import { experiences } from "@/lib/data";
import { cn } from "@/lib/utils";

export function ExperienceSection() {
  const listRef = useRef<HTMLOListElement | null>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 75%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionHeading
          index="03"
          eyebrow="Experience"
          title={
            <>
              Founding, leading and <span className="gradient-text">shipping</span> — inside and outside the classroom.
            </>
          }
          description="Startup execution, client delivery, industry training and teaching — the roles that shaped how I build and lead."
        />

        <ol ref={listRef} className="relative mt-14 grid gap-6 pl-8 md:pl-0">
          {/* track */}
          <span aria-hidden className="absolute bottom-0 left-[11px] top-0 w-px bg-border md:left-1/2 md:-translate-x-1/2" />
          <motion.span
            aria-hidden
            style={{ scaleY }}
            className="absolute bottom-0 left-[11px] top-0 w-px origin-top bg-gradient-to-b from-primary via-accent to-secondary md:left-1/2 md:-translate-x-1/2"
          />

          {experiences.map((item, index) => {
            const left = index % 2 === 0;
            return (
              <li key={`${item.company}-${item.title}`} className="relative md:grid md:grid-cols-2 md:gap-14 md:[&:not(:first-of-type)]:-mt-24">
                {/* node */}
                <span
                  aria-hidden
                  className="absolute -left-8 top-7 flex h-6 w-6 items-center justify-center rounded-full border border-border bg-background md:left-1/2 md:-translate-x-1/2"
                >
                  <span className={cn("h-2.5 w-2.5 rounded-full", item.current ? "bg-success shadow-[0_0_10px_hsl(var(--success))]" : "bg-primary")} />
                </span>

                <motion.div
                  initial={{ opacity: 0, x: left ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "0px 0px -12% 0px" }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className={cn("card group p-6 transition hover:border-primary/40 md:p-7", left ? "md:col-start-1" : "md:col-start-2")}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                    <span className="text-primary">{item.period}</span>
                    <span className="flex items-center gap-2">
                      {item.current ? (
                        <span className="rounded border border-success/30 bg-success/10 px-1.5 py-0.5 text-success">current</span>
                      ) : null}
                      <span className="rounded border border-border bg-muted px-1.5 py-0.5 text-muted-foreground">{item.type}</span>
                    </span>
                  </div>
                  <h3 className="mt-4 text-xl font-semibold">{item.title}</h3>
                  <p className="mt-1 font-medium text-foreground/80">{item.company}</p>
                  <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                    <MapPin className="h-3 w-3" /> {item.location}
                  </p>
                  <p className="mt-4 text-[15px] leading-7 text-muted-foreground">{item.description}</p>
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span key={tag} className="chip">
                        #{tag.toLowerCase().replace(/\s+/g, "-")}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
