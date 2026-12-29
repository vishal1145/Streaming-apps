import { httpClient } from "@/core/http/httpClient";
import { validateServerData } from "@/core/validation/validateServerData";
import { AUTH_ENDPOINTS } from "./authEndpoints";
import { SESSION_REPLY_SCHEMA } from "./sessionSchemas";
import type { SignedInUser } from "./types/session";

export async function fetchSession(): Promise<SignedInUser | null> {
  const response = await httpClient.get(AUTH_ENDPOINTS.session);
  return validateServerData(SESSION_REPLY_SCHEMA, response.data).user;
}
