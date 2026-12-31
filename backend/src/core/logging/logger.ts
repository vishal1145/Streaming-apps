import { pino } from "pino";
import { env } from "@/core/config";

const _NEVER_LOGGED = ["req.headers.cookie", "req.headers.authorization", 'res.headers["set-cookie"]'];

const _LEVEL = env.NODE_ENV === "test" ? "silent" : env.LOG_LEVEL;

export const logger = pino({
  level: _LEVEL,
  redact: _NEVER_LOGGED,
  transport: env.NODE_ENV === "development" ? { target: "pino-pretty" } : undefined,
});

export const requestLogger = logger.child({}, { level: _LEVEL === "info" ? "warn" : _LEVEL });
