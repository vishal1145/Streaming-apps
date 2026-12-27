import { useMutation } from "@tanstack/react-query";
import { announceSessionEvent, useSessionStore } from "@/core/auth";
import { verifySignInCode } from "../api/authApi";

export function useVerifyCode() {
  return useMutation({
    mutationFn: verifySignInCode,
    onSuccess(user) {
      useSessionStore.getState().establish(user);
      announceSessionEvent({ type: "started" });
    },
  });
}
