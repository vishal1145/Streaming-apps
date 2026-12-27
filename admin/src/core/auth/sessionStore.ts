import { create } from "zustand";
import type { SessionState } from "./types/session";

export const useSessionStore = create<SessionState>()((set) => ({
  status: "unknown",
  user: null,
  establish(user) {
    set({ status: "signedIn", user });
  },
  clear() {
    set({ status: "signedOut", user: null });
  },
}));
