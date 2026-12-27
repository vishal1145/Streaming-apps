"use client";

import { useMutation } from "@tanstack/react-query";
import { requestSignInCode } from "../api/authApi";

export function useRequestCode() {
  return useMutation({ mutationFn: requestSignInCode });
}
