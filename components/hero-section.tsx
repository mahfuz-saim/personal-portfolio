import { ArrowDown, ArrowRight, Github, Linkedin, MapPin } from "lucide-react";

import { CountUp } from "@/components/count-up";
import { HeroAiPreview } from "@/components/hero-ai-preview";
import { HeroIntro } from "@/components/hero-intro";
import { ParticleField } from "@/components/particle-field";
import { Reveal } from "@/components/reveal";
import { RotatingText } from "@/components/rotating-text";
import { TechMarquee } from "@/components/tech-marquee";
import { Button } from "@/components/ui/button";
import { roles, site, stats } from "@/lib/data";

export function HeroSection() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 md:pt-36">
      <ParticleField className="pointer-events-none absolute inset-0 -z-10 h-full w-full opacity-70 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_35%,black,transparent)]" />

      <div className="container">
        <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
          <HeroIntro>
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-success/30 bg-success/10 px-3 py-1 font-mono text-xs text-success">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
                </span>
                Open to roles & collaborations
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                <MapPin className="h-3.5 w-3.5" />
                {site.location}
              </span>
            </div>

            <h1 className="mt-7 text-balance text-[2.6rem] font-semibold leading-[1.02] sm:text-6xl lg:text-[4.1rem] xl:text-[4.6rem]">
              Engineering <span className="gradient-text">real‑time, AI‑powered</span> products that ship.
            </h1>

            <p className="mt-6 flex flex-wrap items-baseline gap-x-2 font-mono text-base text-muted-foreground md:text-lg">
              <span className="text-primary">&gt;</span> Mahfuz Saim ·
              <RotatingText words={roles} />
            </p>

            <p className="mt-5 max-w-xl text-pretty text-base leading-7 text-muted-foreground md:text-lg md:leading-8">
              CSE undergrad at RUET and founder of <span className="text-foreground">Bebsapati</span> &{" "}
              <span className="text-foreground">DeveloFirm</span>. I build fast, reliable systems across web, mobile and AI
              — from WebRTC video pipelines to LLM-assisted fintech tools.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Button asChild size="lg" variant="primary">
                <a href="#projects">
                  View my work
                  <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                </a>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <a href="#contact">Start a conversation</a>
              </Button>
              <div className="ml-1 flex items-center gap-1">
                <Button asChild size="icon" variant="ghost">
                  <a href={site.github} target="_blank" rel="noreferrer" aria-label="GitHub profile">
                    <Github className="h-[18px] w-[18px]" />
                  </a>
                </Button>
                <Button asChild size="icon" variant="ghost">
                  <a href={site.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile">
                    <Linkedin className="h-[18px] w-[18px]" />
                  </a>
                </Button>
              </div>
            </div>
          </HeroIntro>

          <HeroAiPreview />
        </div>

        <Reveal delay={0.1} className="mt-16 grid grid-cols-2 overflow-hidden rounded-2xl border border-border bg-card/60 backdrop-blur-xl lg:grid-cols-4">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={[
                "group relative p-5 md:p-7",
                index % 2 === 1 ? "border-l border-border" : "",
                index >= 2 ? "border-t border-border lg:border-t-0" : "",
                index === 2 ? "lg:border-l" : ""
              ].join(" ")}
            >
              <p className="font-display text-3xl font-semibold md:text-4xl">
                {stat.plain ? (
                  <CountUp from={2000} to={stat.value} suffix={stat.suffix} />
                ) : (
                  <CountUp to={stat.value} suffix={stat.suffix} />
                )}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
              <span
                aria-hidden
                className="absolute inset-x-6 bottom-0 h-px scale-x-0 bg-gradient-to-r from-primary to-accent transition-transform duration-500 group-hover:scale-x-100"
              />
            </div>
          ))}
        </Reveal>
      </div>

      <TechMarquee />

      <div className="container flex justify-center pb-4">
        <a
          href="#about"
          className="flex items-center gap-2 font-mono text-xs text-muted-foreground transition hover:text-foreground"
        >
          <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
          scroll
        </a>
      </div>
    </section>
  );
}
