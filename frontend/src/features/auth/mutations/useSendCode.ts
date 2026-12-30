"use client";

import { useMutation } from "@tanstack/react-query";
import { api } from "@/core/http";

function _sendCode(email: string): Promise<void> {
  return api.post("/auth/email/request-code", { body: { email } });
}

export function useSendCode() {
  return useMutation({ mutationFn: _sendCode });
}
