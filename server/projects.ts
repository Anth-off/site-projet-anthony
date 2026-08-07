import { getProjectSlug } from "../src/content/project-slug";
import { projects } from "../src/content/projects";
import type { ProjectSummary } from "../src/types/api";

export function listProjects(): readonly ProjectSummary[] {
  return projects.map((project) => ({
    slug: getProjectSlug(project),
    name: project.name,
    description: project.description,
    status: project.status,
    tags: project.tags,
    repositoryUrl: project.url,
    featured: project.featured,
  }));
}

export function getProject(slug: string): ProjectSummary | undefined {
  const normalizedSlug = slug.toLocaleLowerCase("fr");
  return listProjects().find((project) => project.slug === normalizedSlug);
}
