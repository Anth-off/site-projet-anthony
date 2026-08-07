import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { getRouteStatus, SiteRouter } from "./SiteRouter";

describe("SiteRouter", () => {
  it("affiche l’accueil", () => {
    render(<SiteRouter pathname="/" />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Des idées brutes",
    );
    expect(getRouteStatus("/")).toBe(200);
  });

  it("rend le contenu initial d’un projet", () => {
    render(<SiteRouter pathname="/projets/PrepaTrack/" />);
    expect(screen.getByRole("heading", { name: "PrepaTrack" })).toBeVisible();
    expect(screen.getByRole("link", { name: /Consulter le dépôt/i })).toHaveAttribute(
      "href",
      "https://github.com/N0thyTVOff/PrepaTrack",
    );
    expect(getRouteStatus("/projets/PrepaTrack/")).toBe(200);
  });

  it("rend une page introuvable avec le statut correspondant", () => {
    render(<SiteRouter pathname="/page-inconnue" />);
    expect(
      screen.getByRole("heading", { name: "Cette page n’existe pas." }),
    ).toBeVisible();
    expect(getRouteStatus("/page-inconnue")).toBe(404);
    expect(getRouteStatus("/projets/inconnu")).toBe(404);
    expect(getRouteStatus("/projets/%E0%A4%A")).toBe(404);
  });
});
