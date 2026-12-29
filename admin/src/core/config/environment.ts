import * as zod from "zod";

const _DEFAULT_API_URL = "http://localhost:4000";

const _ENVIRONMENT_SCHEMA = zod.object({
  apiBaseUrl: zod.url(),
  isDevelopment: zod.boolean(),
});

export const environment = _ENVIRONMENT_SCHEMA.parse({
  apiBaseUrl: import.meta.env.VITE_API_URL ?? _DEFAULT_API_URL,
  isDevelopment: import.meta.env.DEV,
});
