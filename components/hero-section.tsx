import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { HeroAiPreview } from "@/components/hero-ai-preview";
import { Button } from "@/components/ui/button";
import { stats } from "@/lib/data";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="container pb-10 pt-10 md:pb-12 md:pt-14">
        <div className="grid items-start gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="animate-reveal">
            <span className="eyebrow">Full-Stack Developer | Startup Founder | CSE Undergraduate</span>
            <h1 className="mt-6 max-w-4xl font-[var(--font-display)] text-4xl font-semibold leading-tight text-balance md:text-6xl md:leading-[1.04]">
              Building
              <span className="gradient-text"> real-world software with product sense and engineering depth.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-muted-foreground md:text-lg">
              Full-stack developer and founder focused on web apps, mobile products, real-time systems, and practical
              AI-driven solutions.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link href="#projects">
                  Explore Projects
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <Link href="#contact">Hire or Collaborate</Link>
              </Button>
            </div>
          </div>

          <HeroAiPreview />
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="surface p-4">
              <p className="text-2xl font-semibold">{stat.value}</p>
              <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
