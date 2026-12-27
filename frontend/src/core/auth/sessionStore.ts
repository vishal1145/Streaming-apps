import { create } from "zustand";
import type { SessionState } from "./types/session";

export const useSessionStore = create<SessionState>()((set) => ({
  status: "unknown",
  viewer: null,
  establish(viewer) {
    set({ status: "signedIn", viewer });
  },
  clear() {
    set({ status: "guest", viewer: null });
  },
}));
