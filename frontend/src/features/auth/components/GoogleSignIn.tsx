"use client";

import { AUTH_ENDPOINTS } from "@/core/auth";
import { PUBLIC_ENV } from "@/core/config";
import { useSignInOptions } from "../queries/useSignInOptions";

const _GOOGLE_START_URL = `${PUBLIC_ENV.NEXT_PUBLIC_API_URL}${AUTH_ENDPOINTS.googleStart}`;

export function GoogleSignIn() {
  const optionsQuery = useSignInOptions();

  if (!optionsQuery.data?.googleSignIn) return null;

  return (
    <>
      <a
        href={_GOOGLE_START_URL}
        className="inline-flex h-12 w-full items-center justify-center rounded-full border border-soft/50 px-8 font-bold text-strong transition-colors hover:border-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-soft"
      >
        Continue with Google
      </a>
      <p className="flex items-center gap-4 text-sm text-soft before:h-px before:flex-1 before:bg-line after:h-px after:flex-1 after:bg-line">
        or
      </p>
    </>
  );
}
