import { create } from "zustand";
import type { TitleGateState } from "../types/player";

export const useTitleGate = create<TitleGateState>((set) => ({
  film: null,
  open: (film) => set({ film }),
  close: () => set({ film: null }),
}));
