import { resolve } from "node:path";

export interface ServerConfig {
  readonly host: string;
  readonly port: number;
  readonly clientDirectory: string;
  readonly production: boolean;
}

const DEFAULT_PORT = 3000;

function parsePort(value: string | undefined): number {
  if (value === undefined || value === "") {
    return DEFAULT_PORT;
  }

  const port = Number(value);
  if (!Number.isInteger(port) || port < 1 || port > 65_535) {
    throw new Error("APP_PORT doit être un entier compris entre 1 et 65535.");
  }

  return port;
}

export function loadServerConfig(
  environment: NodeJS.ProcessEnv = process.env,
  workingDirectory = process.cwd(),
): ServerConfig {
  const host = environment.APP_HOST?.trim() || "127.0.0.1";
  if (/\s/u.test(host) || host.includes("\0")) {
    throw new Error("APP_HOST contient une valeur invalide.");
  }

  const clientDirectoryValue = environment.APP_CLIENT_DIR?.trim() || "dist";
  if (clientDirectoryValue.includes("\0")) {
    throw new Error("APP_CLIENT_DIR contient une valeur invalide.");
  }

  return {
    host,
    port: parsePort(environment.APP_PORT),
    clientDirectory: resolve(workingDirectory, clientDirectoryValue),
    production: environment.NODE_ENV === "production",
  };
}
