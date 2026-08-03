import type { Project } from "../types/project";

interface ProjectCardProps {
  readonly project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="project-card">
      <div className="project-card__topline">
        <span className="status-dot" aria-hidden="true" />
        <span>{project.status}</span>
      </div>
      <h3>{project.name}</h3>
      <p>{project.description}</p>
      <ul className="tag-list" aria-label="Technologies">
        {project.tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>
      <a href={project.url} target="_blank" rel="noreferrer">
        Voir le projet <span aria-hidden="true">↗</span>
      </a>
    </article>
  );
}
