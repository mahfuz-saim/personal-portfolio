import { ProjectCard } from "@/components/project-card";
import { SectionHeading } from "@/components/section-heading";
import { projects } from "@/lib/data";

export function ProjectsSection() {
  return (
    <section id="projects" className="section-padding">
      <div className="container">
        <SectionHeading
          eyebrow="Projects"
          title="Selected work across startups, hackathons, real-time systems, and automation."
          description="These projects reflect the kind of work I care about most: practical impact, strong technical foundations, and product execution that can stand up in both real use and high-pressure environments."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
