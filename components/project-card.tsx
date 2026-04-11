import { ArrowUpRight, Github, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";

type Project = {
  title: string;
  subtitle: string;
  category: string;
  description: string;
  highlights: string[];
  stack: string[];
  status: string;
  github: string;
  demo: string;
};

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="surface surface-glow group relative overflow-hidden p-6 transition duration-500 hover:-translate-y-1 hover:border-secondary/30 md:p-7">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(0,255,204,0.14),transparent_28%),radial-gradient(circle_at_bottom_left,rgba(255,119,0,0.16),transparent_32%)] opacity-0 transition duration-500 group-hover:opacity-100" />

      <div className="relative flex h-full flex-col">
        <div>
          <span className="eyebrow">{project.category}</span>
          <h3 className="mt-4 text-2xl font-semibold">{project.title}</h3>
          <p className="mt-2 text-sm uppercase tracking-[0.2em] text-secondary">{project.subtitle}</p>
        </div>

        <p className="mt-6 text-sm leading-7 text-muted-foreground">{project.description}</p>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.stack.map((item) => (
            <span key={item} className="rounded-full border border-white/10 px-3 py-1 text-xs text-muted-foreground">
              {item}
            </span>
          ))}
        </div>

        <div className="mt-6 space-y-3">
          {project.highlights.map((highlight) => (
            <div key={highlight} className="flex items-start gap-3 text-sm text-foreground/90">
              <Sparkles className="mt-0.5 h-4 w-4 text-accent" />
              <span>{highlight}</span>
            </div>
          ))}
        </div>

        <div className="mt-8 flex items-center justify-between gap-4 border-t border-white/10 pt-5">
          <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">{project.status}</p>
          <div className="flex gap-2">
            <Button asChild size="icon" variant="ghost">
              <a href={project.github} aria-label={`${project.title} GitHub link`} target="_blank" rel="noopener noreferrer">
                <Github className="h-4 w-4" />
              </a>
            </Button>
            <Button asChild size="icon" variant="secondary">
              <a href={project.demo} aria-label={`${project.title} demo link`} target="_blank" rel="noopener noreferrer">
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}
