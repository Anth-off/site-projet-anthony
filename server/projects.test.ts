// @vitest-environment node

import { describe, expect, it } from "vitest";
import { getProject, listProjects } from "./projects";

describe("project API data", () => {
  it("normalise le contenu local", () => {
    expect(listProjects()).toEqual([
      expect.objectContaining({
        slug: "prepatrack",
        name: "PrepaTrack",
        repositoryUrl: "https://github.com/N0thyTVOff/PrepaTrack",
      }),
    ]);
  });

  it("retrouve un projet sans tenir compte de la casse", () => {
    expect(getProject("PREPATRACK")?.name).toBe("PrepaTrack");
    expect(getProject("inconnu")).toBeUndefined();
  });
});
