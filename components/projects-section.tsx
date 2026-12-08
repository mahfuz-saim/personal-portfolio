"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, BookMarked, Github } from "lucide-react";

import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { languageColors, moreRepos, projectFilters, projects, site } from "@/lib/data";
import { cn } from "@/lib/utils";

export function ProjectsSection() {
  const [filter, setFilter] = useState("All");

  const visible = useMemo(
    () => (filter === "All" ? projects : projects.filter((project) => project.tags.includes(filter))),
    [filter]
  );

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            index="02"
            eyebrow="Selected work"
            title={
              <>
                Products built for <span className="gradient-text">real users</span>, real pressure and real scale.
              </>
            }
            description="Startup products, hackathon wins and full-stack systems — each one shipped with a clear problem, a strong technical core and a measurable outcome."
          />

          <Reveal delay={0.1}>
            <div role="tablist" aria-label="Filter projects" className="flex flex-wrap gap-1 rounded-xl border border-border bg-card/70 p-1 backdrop-blur">
              {projectFilters.map((item) => {
                const active = filter === item;
                const count = item === "All" ? projects.length : projects.filter((p) => p.tags.includes(item)).length;
                return (
                  <button
                    key={item}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(item)}
                    className={cn(
                      "relative rounded-lg px-3 py-1.5 text-sm transition-colors",
                      active ? "text-background" : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {active ? (
                      <motion.span
                        layoutId="project-filter"
                        className="absolute inset-0 rounded-lg bg-foreground"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      />
                    ) : null}
                    <span className="relative">
                      {item}
                      <span className={cn("ml-1.5 font-mono text-[10px]", active ? "text-background/70" : "text-muted-foreground/70")}>
                        {count}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        <motion.div layout className="mt-12 grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {visible.map((project) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, y: 30, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <ProjectCard project={project} index={projects.indexOf(project)} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* More repositories */}
        <Reveal className="mt-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">
                <BookMarked className="h-3.5 w-3.5" /> More on GitHub
              </p>
              <h3 className="mt-3 text-2xl font-semibold md:text-3xl">Experiments, tools & coursework</h3>
            </div>
            <Button asChild variant="secondary" size="sm">
              <a href={`${site.github}?tab=repositories`} target="_blank" rel="noreferrer">
                <Github className="h-4 w-4" /> All repositories
              </a>
            </Button>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {moreRepos.map((repo, index) => (
            <Reveal key={repo.name} delay={index * 0.05}>
              <a
                href={repo.href}
                target="_blank"
                rel="noreferrer"
                className="card group flex h-full flex-col p-5 transition hover:-translate-y-1 hover:border-primary/40"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="flex min-w-0 items-center gap-2 font-mono text-sm font-medium text-primary">
                    <BookMarked className="h-4 w-4 shrink-0 text-muted-foreground" />
                    <span className="truncate">{repo.name}</span>
                  </p>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
                </div>
                <p className="mt-3 flex-1 text-sm leading-6 text-muted-foreground">{repo.description}</p>
                <p className="mt-4 flex items-center gap-2 font-mono text-xs text-muted-foreground">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: languageColors[repo.language] ?? "#888" }} />
                  {repo.language}
                </p>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
