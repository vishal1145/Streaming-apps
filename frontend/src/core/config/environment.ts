import * as zod from "zod";

const _DEFAULT_API_URL = "http://localhost:4000";

const _ENVIRONMENT_SCHEMA = zod.object({ apiBaseUrl: zod.url() });

export const environment = _ENVIRONMENT_SCHEMA.parse({
  apiBaseUrl: process.env.NEXT_PUBLIC_API_URL ?? _DEFAULT_API_URL,
});
