import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { App } from "./App";

describe("App", () => {
  it("présente Anthony et son projet public", () => {
    render(<App />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Des idées brutes",
    );
    expect(screen.getByRole("heading", { name: "PrepaTrack" })).toBeVisible();
    expect(screen.getByRole("link", { name: /Voir le projet/i })).toHaveAttribute(
      "href",
      "https://github.com/N0thyTVOff/PrepaTrack",
    );
  });
});
