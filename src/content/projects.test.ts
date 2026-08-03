import { describe, expect, it } from "vitest";
import { getFeaturedProjects, projects } from "./projects";

describe("getFeaturedProjects", () => {
  it("retourne uniquement les projets mis en avant", () => {
    expect(getFeaturedProjects(projects)).toEqual([projects[0]]);
  });

  it("retourne une liste vide sans projet mis en avant", () => {
    const hidden = projects.map((project) => ({ ...project, featured: false }));
    expect(getFeaturedProjects(hidden)).toEqual([]);
  });
});
