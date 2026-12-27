"use client";

import { useToastStore } from "@/shared/lib/toastStore";

export function Toaster() {
  const toasts = useToastStore((state) => state.toasts);

  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 bottom-24 z-50 flex flex-col items-center gap-2 px-4"
    >
      {toasts.map((toast) => (
        <p key={toast.id} className="rounded-full bg-strong px-5 py-2.5 text-sm font-semibold text-inverse shadow-xl">
          {toast.text}
        </p>
      ))}
    </div>
  );
}
