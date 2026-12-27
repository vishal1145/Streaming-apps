import * as zod from "zod";
import { ENV_SCHEMA } from "./envSchema";
import type { Env, EnvSource } from "./types/env";

export function loadEnv(source: EnvSource = process.env): Env {
  const parsed = ENV_SCHEMA.safeParse(source);
  if (parsed.success) return parsed.data;
  throw new Error(`The environment is not valid.\n${zod.prettifyError(parsed.error)}`);
}
