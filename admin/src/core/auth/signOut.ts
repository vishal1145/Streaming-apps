import { api } from "@/core/http/api";
import { endSession } from "./sessionEnded";

export async function signOut(): Promise<void> {
  try {
    await api.post("/auth/sign-out");
  } finally {
    endSession("logout");
  }
}
