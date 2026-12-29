"use client";

import { useQuery } from "@tanstack/react-query";
import { httpClient } from "@/core/http";
import { validateServerData } from "@/core/validation";
import { SIGN_IN_OPTIONS_SCHEMA } from "../schemas/signInSchemas";
import type { SignInOptions } from "../types/signIn";

const _SIGN_IN_OPTIONS_ENDPOINT = "/auth/options";
const _SIGN_IN_OPTIONS_KEY = ["sign-in-options"] as const;

async function _fetchSignInOptions(): Promise<SignInOptions> {
  const response = await httpClient.get(_SIGN_IN_OPTIONS_ENDPOINT);
  return validateServerData(SIGN_IN_OPTIONS_SCHEMA, response.data);
}

export function useSignInOptions() {
  return useQuery({ queryKey: _SIGN_IN_OPTIONS_KEY, queryFn: _fetchSignInOptions, staleTime: Infinity });
}
