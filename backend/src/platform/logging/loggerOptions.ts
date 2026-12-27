import type { LoggerOptions } from "pino";
import type { Env } from "@/platform/config";

export function loggerOptions(env: Env): LoggerOptions {
  if (env.NODE_ENV === "development") return { level: env.LOG_LEVEL, transport: { target: "pino-pretty" } };
  return { level: env.LOG_LEVEL };
}
