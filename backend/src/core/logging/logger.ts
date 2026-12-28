import { pino } from "pino";
import { env } from "@/core/config";

const _NEVER_LOGGED = ["req.headers.cookie", "req.headers.authorization", 'res.headers["set-cookie"]'];

export const logger = pino({
  level: env.NODE_ENV === "test" ? "silent" : env.LOG_LEVEL,
  redact: _NEVER_LOGGED,
  transport: env.NODE_ENV === "development" ? { target: "pino-pretty" } : undefined,
});
