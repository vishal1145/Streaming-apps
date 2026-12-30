"use client";

import { useMutation } from "@tanstack/react-query";
import { endSession } from "@/core/auth";
import { toAppError } from "@/core/error-handling";
import { api } from "@/core/http";
import { notify } from "@/shared/lib/notify";

function _signOut(): Promise<void> {
  return api.post("/auth/sign-out");
}

export function useSignOut() {
  return useMutation({
    mutationFn: _signOut,
    onSuccess() {
      endSession("logout");
      notify("You are signed out.");
    },
    onError(error) {
      notify(toAppError(error).message);
    },
  });
}
