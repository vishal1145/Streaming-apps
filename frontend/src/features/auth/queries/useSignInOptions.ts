"use client";

import { useQuery } from "@tanstack/react-query";
import { api } from "@/core/http";
import type { SignInOptions } from "../types/signIn";

const _SIGN_IN_OPTIONS_KEY = ["sign-in-options"] as const;

function _fetchSignInOptions(): Promise<SignInOptions> {
  return api.get("/auth/options");
}

export function useSignInOptions() {
  return useQuery({ queryKey: _SIGN_IN_OPTIONS_KEY, queryFn: _fetchSignInOptions, staleTime: Infinity });
}
