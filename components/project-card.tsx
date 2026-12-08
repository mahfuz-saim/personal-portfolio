"use client";

import { ArrowUpRight, Github, Star } from "lucide-react";

import { ProjectVisual } from "@/components/project-visual";
import type { Project } from "@/lib/data";
import { cn } from "@/lib/utils";

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const onPointerMove = (event: React.PointerEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--x", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--y", `${event.clientY - rect.top}px`);
  };

  return (
    <article
      onPointerMove={onPointerMove}
      className="card spotlight group flex h-full flex-col overflow-hidden transition-all duration-500 hover:-translate-y-1 hover:border-primary/40"
    >
      <div className="relative aspect-[20/9] overflow-hidden border-b border-border bg-muted/30">
        <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-[1.04]">
          <ProjectVisual kind={project.visual} />
        </div>
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-card/80 to-transparent" />
      </div>

      <div className="relative flex flex-1 flex-col p-6">
        <p className="mb-3 flex flex-wrap items-center gap-2 font-mono text-[11px] text-muted-foreground">
          <span>{String(index + 1).padStart(2, "0")}</span>
          <span className="h-px w-4 bg-border" aria-hidden />
          <span className="text-foreground/80">{project.category}</span>
          {project.stars ? (
            <span className="ml-1 inline-flex items-center gap-1 rounded border border-amber-500/30 bg-amber-500/10 px-1.5 text-amber-600 dark:text-amber-300">
              <Star className="h-3 w-3 fill-current" /> {project.stars} stars
            </span>
          ) : null}
        </p>
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-xl font-semibold md:text-2xl">{project.title}</h3>
            <p className="mt-1 font-mono text-xs uppercase tracking-wider text-primary">{project.subtitle}</p>
          </div>
          <div className="flex shrink-0 gap-1.5">
            {project.github ? (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} source code on GitHub`}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted-foreground transition hover:border-primary/50 hover:text-foreground"
              >
                <Github className="h-4 w-4" />
              </a>
            ) : null}
            {project.demo ? (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${project.title} live`}
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-foreground text-background transition hover:-translate-y-0.5"
              >
                <ArrowUpRight className="h-4 w-4" />
              </a>
            ) : null}
          </div>
        </div>

        <p className="mt-4 text-[15px] leading-7 text-muted-foreground">{project.description}</p>

        <ul className="mt-5 grid gap-2">
          {project.highlights.map((highlight) => (
            <li key={highlight} className="flex items-start gap-2.5 text-sm text-foreground/85">
              <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-br from-primary to-accent" />
              {highlight}
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-6">
          <div className="flex flex-wrap gap-1.5">
            {project.stack.map((item) => (
              <span key={item} className="chip">
                {item}
              </span>
            ))}
          </div>
          <p
            className={cn(
              "mt-5 flex items-center gap-2 border-t border-border pt-4 font-mono text-xs text-muted-foreground"
            )}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-success" />
            {project.status}
          </p>
        </div>
      </div>
    </article>
  );
}
