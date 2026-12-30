import { api } from "@/core/http/api";
import type { SignedInUser } from "./types/session";

export function fetchSession(): Promise<SignedInUser | null> {
  return api.get("/auth/session");
}
