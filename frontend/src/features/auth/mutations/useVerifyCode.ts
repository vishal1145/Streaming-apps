"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { rememberViewer } from "@/core/auth";
import type { Viewer } from "@/core/auth";
import { httpClient } from "@/core/http";
import { validateServerData } from "@/core/validation";
import { SIGNED_IN_REPLY_SCHEMA } from "../schemas/signInSchemas";
import type { SignInCode } from "../types/signIn";

const _VERIFY_CODE_ENDPOINT = "/auth/email/verify-code";

async function _verifyCode(signInCode: SignInCode): Promise<Viewer> {
  const response = await httpClient.post(_VERIFY_CODE_ENDPOINT, signInCode);
  return validateServerData(SIGNED_IN_REPLY_SCHEMA, response.data).user;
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
