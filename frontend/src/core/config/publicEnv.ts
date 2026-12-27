import * as zod from "zod";

const _DEFAULT_API_URL = "http://localhost:4000";

const _PUBLIC_ENV_SCHEMA = zod.object({
  NEXT_PUBLIC_API_URL: zod.url(),
});

export const PUBLIC_ENV = _PUBLIC_ENV_SCHEMA.parse({
  NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL ?? _DEFAULT_API_URL,
});
