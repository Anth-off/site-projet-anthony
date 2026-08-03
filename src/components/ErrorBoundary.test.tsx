import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ErrorBoundary } from "./ErrorBoundary";

function BrokenComponent(): never {
  throw new Error("test error");
}

describe("ErrorBoundary", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("affiche son contenu en situation normale", () => {
    render(
      <ErrorBoundary>
        <p>Contenu disponible</p>
      </ErrorBoundary>,
    );
    expect(screen.getByText("Contenu disponible")).toBeVisible();
  });

  it("affiche un recours compréhensible lorsqu’un composant échoue", () => {
    vi.spyOn(console, "error").mockImplementation(() => undefined);
    render(
      <ErrorBoundary>
        <BrokenComponent />
      </ErrorBoundary>,
    );
    expect(
      screen.getByRole("heading", { name: "Cette page n’a pas pu s’afficher." }),
    ).toBeVisible();
    expect(screen.getByRole("button", { name: "Réessayer" })).toBeEnabled();
  });
});
