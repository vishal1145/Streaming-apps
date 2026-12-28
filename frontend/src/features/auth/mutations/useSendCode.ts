"use client";

import { useMutation } from "@tanstack/react-query";
import { httpClient } from "@/core/http";

const _SEND_CODE_ENDPOINT = "/auth/email/request-code";

async function _sendCode(email: string): Promise<void> {
  await httpClient.post(_SEND_CODE_ENDPOINT, { body: { email } });
}

export function useSendCode() {
  return useMutation({ mutationFn: _sendCode });
}
