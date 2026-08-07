import { describe, expect, it } from "vitest";
import type { Project } from "../types/project";
import { findProjectBySlug, getProjectSlug } from "./project-slug";

const project: Project = {
  name: "PrepaTrack",
  description: "Un projet de test.",
  status: "disponible",
  tags: ["TypeScript"],
  url: "https://github.com/N0thyTVOff/PrepaTrack",
  featured: true,
};

describe("project slugs", () => {
  it("dérive le slug depuis le nom du dépôt", () => {
    expect(getProjectSlug(project)).toBe("prepatrack");
  });

  it("retrouve un projet sans tenir compte de la casse", () => {
    expect(findProjectBySlug("PREPATRACK", [project])).toBe(project);
  });

  it("refuse une URL sans nom de dépôt", () => {
    expect(() => getProjectSlug({ ...project, url: "https://github.com" })).toThrow(
      "nom de projet",
    );
  });
});
