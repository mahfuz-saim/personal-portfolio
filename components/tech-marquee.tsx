import { marqueeTech } from "@/lib/data";

export function TechMarquee() {
  const items = [...marqueeTech, ...marqueeTech];

  return (
    <div className="relative mt-16 border-y border-border bg-card/40 py-4 backdrop-blur">
      <div className="mask-fade-x flex overflow-hidden" aria-label="Technologies I work with">
        <ul className="flex shrink-0 animate-marquee items-center gap-10 pr-10 hover:[animation-play-state:paused]">
          {items.map((tech, index) => (
            <li
              key={`${tech}-${index}`}
              aria-hidden={index >= marqueeTech.length}
              className="flex items-center gap-3 whitespace-nowrap font-mono text-sm text-muted-foreground"
            >
              <span className="text-primary/70">◆</span>
              {tech}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
