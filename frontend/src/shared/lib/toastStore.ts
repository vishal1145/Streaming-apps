import { create } from "zustand";
import type { ToastState } from "@/shared/types";

export const useToastStore = create<ToastState>((set) => ({
  toasts: [],
  add: (toast) => set((state) => ({ toasts: [...state.toasts, toast] })),
  remove: (toastId) => set((state) => ({ toasts: state.toasts.filter((toast) => toast.id !== toastId) })),
}));
