import { httpClient } from "@/core/http/httpClient";
import { AUTH_ENDPOINTS } from "./authEndpoints";
import { announceSessionEvent } from "./sessionEvents";

export async function signOut(): Promise<void> {
  try {
    await httpClient.post(AUTH_ENDPOINTS.signOut);
  } finally {
    announceSessionEvent({ type: "ended", reason: "signedOut" });
  }
}
