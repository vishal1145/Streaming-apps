import type { LoggerOptions } from "pino";
import type { Env } from "@/core/config";

const _NEVER_LOGGED = ["req.headers.cookie", "req.headers.authorization", 'res.headers["set-cookie"]'];

export function loggerOptions(env: Env): LoggerOptions {
  const options: LoggerOptions = { level: env.LOG_LEVEL, redact: _NEVER_LOGGED };
  if (env.NODE_ENV === "development") return { ...options, transport: { target: "pino-pretty" } };
  return options;
}
