import { useMutation } from "@tanstack/react-query";
import { useSessionStore } from "@/core/auth";
import { verifySignInCode } from "../api/authApi";

export function useVerifyCode() {
  return useMutation({
    mutationFn: verifySignInCode,
    onSuccess(user) {
      useSessionStore.getState().establish(user);
    },
  });
}
