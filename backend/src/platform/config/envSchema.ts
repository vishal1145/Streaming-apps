import * as zod from "zod";

export const ENV_SCHEMA = zod.object({
  NODE_ENV: zod.enum(["development", "test", "production"]).default("development"),
  API_HOST: zod.string().min(1).default("0.0.0.0"),
  API_PORT: zod.coerce.number().int().positive().default(4000),
  WEB_ORIGIN: zod.url().default("http://localhost:3000"),
  LOG_LEVEL: zod.enum(["fatal", "error", "warn", "info", "debug", "trace"]).default("info"),
});
