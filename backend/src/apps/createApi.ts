import type { Env } from "@/platform/config";
import { buildServer } from "@/platform/http";

export async function createApi(env: Env) {
  return buildServer(env);
}
