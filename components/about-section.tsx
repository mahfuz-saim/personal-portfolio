import Image from "next/image";
import { Cpu, GitCommitHorizontal, Rocket, Users } from "lucide-react";

import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { journey } from "@/lib/data";

const principles = [
  {
    icon: Cpu,
    title: "Engineering depth",
    text: "Backend-heavy systems, real-time pipelines and clean, typed code that holds up in production."
  },
  {
    icon: Rocket,
    title: "Product sense",
    text: "I start from the user's pain point and measure success by whether people actually use it."
  },
  {
    icon: Users,
    title: "Ownership",
    text: "Founder mindset: idea → architecture → UI → deploy → iterate. No hand-offs, no excuses."
  }
];

export function AboutSection() {
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHeading
          index="01"
          eyebrow="About"
          title={
            <>
              A product-minded engineer who turns <span className="gradient-text">messy real-world problems</span> into
              reliable software.
            </>
          }
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          {/* Portrait */}
          <Reveal className="group relative mx-auto w-full max-w-[400px] lg:mx-0">
            <div className="card relative overflow-hidden p-3">
              <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-gradient-to-b from-muted to-card">
                <div aria-hidden className="bg-dots absolute inset-0 opacity-60" />
                <Image
                  src="/images/saim.png"
                  alt="Portrait of Mahfuz Saim"
                  fill
                  sizes="(min-width: 1024px) 400px, 90vw"
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
                <div aria-hidden className="absolute inset-x-0 top-0 h-24 animate-scan bg-gradient-to-b from-transparent via-primary/10 to-transparent" />

                {/* corner brackets */}
                {["left-3 top-3 border-l-2 border-t-2", "right-3 top-3 border-r-2 border-t-2", "bottom-3 left-3 border-b-2 border-l-2", "bottom-3 right-3 border-b-2 border-r-2"].map(
                  (position) => (
                    <span key={position} aria-hidden className={`absolute h-5 w-5 border-primary/80 ${position}`} />
                  )
                )}

                <div className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-lg border border-white/15 bg-black/50 px-3 py-2 font-mono text-[11px] text-white backdrop-blur-md">
                  <span>
                    <span className="text-emerald-400">●</span> mahfuz_saim.png
                  </span>
                  <span className="text-white/60">RUET · CSE</span>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="grid gap-6">
            {/* README card */}
            <Reveal delay={0.1} className="card overflow-hidden">
              <div className="flex items-center justify-between border-b border-border px-5 py-3 font-mono text-xs text-muted-foreground">
                <span>📄 README.md</span>
                <span>markdown</span>
              </div>
              <div className="grid gap-4 p-6 text-[15px] leading-7 text-muted-foreground md:p-7">
                <p>
                  <span className="font-mono text-primary">## </span>
                  <span className="font-semibold text-foreground">Hi, I&apos;m Saim 👋</span>
                </p>
                <p>
                  My work sits where <span className="text-foreground">engineering depth</span> meets{" "}
                  <span className="text-foreground">practical product thinking</span>. I turn real-world pain points into
                  software across web, mobile, automation and AI-assisted systems.
                </p>
                <p>
                  I moved from competitive programming into shipping: startup products, automation tooling, real-time apps
                  and hackathon builds where speed, clarity and technical judgement all matter.
                </p>
                <p>
                  Right now I&apos;m most excited by <span className="text-foreground">backend-heavy systems</span>,{" "}
                  <span className="text-foreground">LLM-powered workflows</span> and scalable apps that still demand great
                  UX.
                </p>
              </div>
            </Reveal>

            {/* principles */}
            <div className="grid gap-4 sm:grid-cols-3">
              {principles.map(({ icon: Icon, title, text }, index) => (
                <Reveal key={title} delay={0.15 + index * 0.08} className="card p-5 transition hover:-translate-y-1 hover:border-primary/40">
                  <span className="icon-tile">
                    <Icon className="h-[18px] w-[18px]" />
                  </span>
                  <p className="mt-4 font-display font-semibold">{title}</p>
                  <p className="mt-1.5 text-sm leading-6 text-muted-foreground">{text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        {/* Journey as git log */}
        <Reveal delay={0.1} className="card mt-6 overflow-hidden">
          <div className="flex items-center justify-between border-b border-border px-5 py-3 font-mono text-xs text-muted-foreground">
            <span className="flex items-center gap-2">
              <GitCommitHorizontal className="h-4 w-4 text-primary" />
              git log --oneline --reverse journey
            </span>
            <span className="hidden sm:inline">{journey.length} commits</span>
          </div>
          <ol className="relative grid gap-0 p-5 font-mono text-[13px] md:p-6">
            <span aria-hidden className="absolute bottom-8 left-[33px] top-8 w-px bg-gradient-to-b from-primary via-accent to-secondary md:left-[37px]" />
            {journey.map((commit, index) => (
              <li key={commit.hash} className="relative flex items-start gap-4 py-2.5">
                <span
                  aria-hidden
                  className={[
                    "relative z-10 mt-1 h-3 w-3 shrink-0 rounded-full border-2 bg-background",
                    index === journey.length - 1 ? "border-secondary shadow-[0_0_12px_hsl(var(--secondary))]" : "border-primary"
                  ].join(" ")}
                />
                <span className="text-amber-600 dark:text-amber-400">{commit.hash}</span>
                <span className="min-w-0 flex-1 text-foreground/90">
                  {commit.message}
                  {commit.tag ? (
                    <span className="ml-2 inline-flex rounded border border-primary/40 bg-primary/10 px-1.5 text-[10px] text-primary">
                      {commit.tag}
                    </span>
                  ) : null}
                </span>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
