import { pino, type Logger } from "pino";
import type { Env } from "@/platform/config";
import { loggerOptions } from "./loggerOptions";

export function createLogger(env: Env): Logger {
  return pino(loggerOptions(env));
}
