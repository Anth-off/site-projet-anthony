import { describe, expect, it } from "vitest";
import { render } from "./entry-server";

describe("server rendering", () => {
  it("rend l’accueil en HTML", () => {
    const result = render("/");
    expect(result.status).toBe(200);
    expect(result.html).toContain("Des idées brutes");
  });

  it("rend une page projet en HTML", () => {
    const result = render("/projets/prepatrack");
    expect(result.status).toBe(200);
    expect(result.html).toContain("PrepaTrack");
    expect(result.html).toContain("Consulter le dépôt GitHub");
  });

  it("rend une page 404", () => {
    const result = render("/inconnue");
    expect(result.status).toBe(404);
    expect(result.html).toContain("Cette page n’existe pas");
  });
});
