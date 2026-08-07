// @vitest-environment node

import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { loadServerConfig } from "./config";

describe("server configuration", () => {
  it("fournit des valeurs locales sûres par défaut", () => {
    expect(loadServerConfig({}, "C:/application")).toEqual({
      host: "127.0.0.1",
      port: 3000,
      clientDirectory: resolve("C:/application", "dist"),
      production: false,
    });
  });

  it("valide et normalise les valeurs configurées", () => {
    expect(
      loadServerConfig(
        {
          APP_HOST: " 0.0.0.0 ",
          APP_PORT: "8080",
          APP_CLIENT_DIR: "public-build",
          NODE_ENV: "production",
        },
        "C:/application",
      ),
    ).toEqual({
      host: "0.0.0.0",
      port: 8080,
      clientDirectory: resolve("C:/application", "public-build"),
      production: true,
    });
  });

  it.each(["0", "65536", "abc", "12.5"])("refuse le port invalide %s", (port) => {
    expect(() => loadServerConfig({ APP_PORT: port })).toThrow("APP_PORT");
  });

  it("refuse un hôte ou un chemin contenant des caractères interdits", () => {
    expect(() => loadServerConfig({ APP_HOST: "invalid host" })).toThrow("APP_HOST");
    expect(() => loadServerConfig({ APP_CLIENT_DIR: "dist\0secret" })).toThrow(
      "APP_CLIENT_DIR",
    );
  });
});
