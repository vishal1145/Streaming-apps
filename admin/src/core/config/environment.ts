import * as zod from "zod";

const _DEFAULT_API_URL = "http://localhost:4000";

const _ENVIRONMENT_SCHEMA = zod.object({
  apiUrl: zod.url(),
  isDevelopment: zod.boolean(),
});

export const ENVIRONMENT = _ENVIRONMENT_SCHEMA.parse({
  apiUrl: import.meta.env.VITE_API_URL ?? _DEFAULT_API_URL,
  isDevelopment: import.meta.env.DEV,
});
