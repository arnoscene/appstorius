import type { Project } from "@/app/data/projects";

export function ProjectGrid({ projects }: { projects: Project[] }) {
  const colors = ["border-[--color-gold]", "border-[--color-red]", "border-[--color-green]"];
  const textColors = ["text-[--color-gold]", "text-[--color-red]", "text-[--color-green]"];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 stagger">
      {projects.map((project, index) => (
        <div
          key={project.id}
          className={`glass rounded-xl p-5 card-hover border-l-4 ${colors[index % 3]}`}
        >
          <h4 className={`font-bold mb-2 ${textColors[index % 3]}`}>
            {project.title}
          </h4>
          <p className="text-[--color-gold]/60 text-sm mb-3">
            {project.description}
          </p>
          <div className="flex flex-wrap gap-1">
            {project.techStack.slice(0, 3).map((tech) => (
              <span
                key={tech}
                className="px-2 py-0.5 text-xs bg-[--color-gold]/10 text-[--color-gold]/60 rounded"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
