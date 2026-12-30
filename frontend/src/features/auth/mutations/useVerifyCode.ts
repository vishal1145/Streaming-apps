"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { rememberViewer } from "@/core/auth";
import type { Viewer } from "@/core/auth";
import { api } from "@/core/http";
import type { SignInCode } from "../types/signIn";

function _verifyCode(signInCode: SignInCode): Promise<Viewer> {
  return api.post("/auth/email/verify-code", { body: signInCode });
}

export function useVerifyCode() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: _verifyCode,
    onSuccess(viewer) {
      rememberViewer(queryClient, viewer);
    },
  });
}
