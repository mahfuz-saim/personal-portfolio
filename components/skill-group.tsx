"use client";

type SkillGroupProps = {
  title: string;
  items: {
    name: string;
    logo: string;
  }[];
};

export function SkillGroup({ title, items }: SkillGroupProps) {
  return (
    <div className="space-y-4">
      <h3 className="text-center text-sm font-semibold uppercase tracking-[0.1em] text-muted-foreground">{title}</h3>
      <div className="justify-center">
        <div className="grid grid-cols-3 gap-4 sm:grid-cols-4 md:grid-cols-6 justify-center">
          {items.map((skill) => (
            <div
              key={skill.name}
              className="group flex flex-col items-center justify-center gap-2 rounded-lg border border-white/5 bg-white/5 p-4 transition-all hover:border-white/20 hover:bg-white/10"
              title={skill.name}
            >
              <img
                src={skill.logo}
                alt={skill.name}
                className="h-8 w-8 object-contain grayscale transition-all group-hover:grayscale-0"
              />
              <span className="text-xs text-center text-muted-foreground line-clamp-1">{skill.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
