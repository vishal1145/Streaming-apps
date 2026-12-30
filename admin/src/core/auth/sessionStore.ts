import { create } from "zustand";
import { armSessionGuard } from "./sessionEnded";
import type { SessionState } from "./types/session";

export const useSessionStore = create<SessionState>()((set) => ({
  status: "unknown",
  user: null,
  establish(user) {
    armSessionGuard();
    set({ status: "signedIn", user });
  },
  clear() {
    set({ status: "signedOut", user: null });
  },
}));
