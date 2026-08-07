export interface LogContext {
  readonly requestId?: string;
  readonly method?: string;
  readonly pathname?: string;
  readonly status?: number;
  readonly errorType?: string;
}

export interface Logger {
  readonly info: (event: string, context: LogContext) => void;
  readonly error: (event: string, context: LogContext) => void;
}

function writeLog(level: "info" | "error", event: string, context: LogContext): void {
  const entry = JSON.stringify({
    timestamp: new Date().toISOString(),
    level,
    event,
    ...context,
  });

  if (level === "error") {
    console.error(entry);
  } else {
    console.info(entry);
  }
}

export const logger: Logger = {
  info: (event, context) => {
    writeLog("info", event, context);
  },
  error: (event, context) => {
    writeLog("error", event, context);
  },
};
