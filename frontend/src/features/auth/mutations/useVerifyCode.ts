"use client";

import { useMutation } from "@tanstack/react-query";
import { announceSessionEvent, useSessionStore } from "@/core/auth";
import { verifySignInCode } from "../api/authApi";

export function useVerifyCode() {
  return useMutation({
    mutationFn: verifySignInCode,
    onSuccess(viewer) {
      useSessionStore.getState().establish(viewer);
      announceSessionEvent({ type: "started" });
    },
  });
}
