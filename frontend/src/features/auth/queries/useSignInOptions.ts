"use client";

import { useQuery } from "@tanstack/react-query";
import { createCacheKeys } from "@/core/query";
import { fetchSignInOptions } from "../api/authApi";

const _SIGN_IN_OPTION_KEYS = createCacheKeys("sign-in-options");

export function useSignInOptions() {
  return useQuery({ queryKey: _SIGN_IN_OPTION_KEYS.all, queryFn: fetchSignInOptions, staleTime: Infinity });
}
