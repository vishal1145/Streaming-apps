import { create } from "zustand";
import type { WorkspaceState } from "./types/workspace";

export const useWorkspaceStore = create<WorkspaceState>()((set) => ({
  theme: "light",
  changeTheme(theme) {
    set({ theme });
  },
}));
