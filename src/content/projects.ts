import type { Project } from "../types/project";

export const projects = [
  {
    name: "PrepaTrack",
    description:
      "Une PWA locale et auto-hébergeable pour suivre la préparation de commandes, même hors connexion.",
    status: "disponible",
    tags: ["TypeScript", "PWA", "Local-first"],
    url: "https://github.com/N0thyTVOff/PrepaTrack",
    featured: true,
  },
] as const satisfies readonly Project[];

export function getFeaturedProjects(items: readonly Project[]): readonly Project[] {
  return items.filter((project) => project.featured);
}
