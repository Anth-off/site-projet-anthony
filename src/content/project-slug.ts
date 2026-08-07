import type { Project } from "../types/project";

export function getProjectSlug(project: Project): string {
  const segments = new URL(project.url).pathname.split("/").filter(Boolean);
  const repositoryName = segments.at(-1);

  if (!repositoryName) {
    throw new Error("L’URL du dépôt ne contient pas de nom de projet.");
  }

  return repositoryName.toLocaleLowerCase("fr");
}

export function findProjectBySlug(
  slug: string,
  items: readonly Project[],
): Project | undefined {
  const normalizedSlug = slug.toLocaleLowerCase("fr");
  return items.find((project) => getProjectSlug(project) === normalizedSlug);
}
