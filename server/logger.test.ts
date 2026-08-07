// @vitest-environment node

import { afterEach, describe, expect, it, vi } from "vitest";
import { logger } from "./logger";

describe("logger", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("écrit uniquement le contexte explicitement autorisé", () => {
    const info = vi.spyOn(console, "info").mockImplementation(() => undefined);
    logger.info("request_completed", { requestId: "request-1", pathname: "/api/health" });
    expect(info).toHaveBeenCalledOnce();
    expect(info.mock.calls[0]?.[0]).toContain('"pathname":"/api/health"');
  });

  it("sépare les événements d’erreur", () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => undefined);
    logger.error("request_failed", { errorType: "Error", status: 500 });
    expect(error).toHaveBeenCalledOnce();
    expect(error.mock.calls[0]?.[0]).toContain('"level":"error"');
  });
});
