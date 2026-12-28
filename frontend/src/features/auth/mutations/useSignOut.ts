"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { forgetViewer } from "@/core/auth";
import { readErrorMessage } from "@/core/error-handling";
import { httpClient } from "@/core/http";
import { notify } from "@/shared/lib/notify";

const _SIGN_OUT_ENDPOINT = "/auth/sign-out";

async function _signOut(): Promise<void> {
  await httpClient.post(_SIGN_OUT_ENDPOINT);
}

export function useSignOut() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: _signOut,
    onSuccess() {
      forgetViewer(queryClient);
      notify("You are signed out.");
    },
    onError(error) {
      notify(readErrorMessage(error));
    },
  });
}
