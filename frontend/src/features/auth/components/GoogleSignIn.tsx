"use client";

import { PUBLIC_ENV } from "@/core/config";
import { ButtonLink } from "@/shared/components/ui/ButtonLink";
import { useSignInOptions } from "../queries/useSignInOptions";

const _GOOGLE_START_URL = `${PUBLIC_ENV.NEXT_PUBLIC_API_URL}/auth/google/start`;

export function GoogleSignIn() {
  const { data: options } = useSignInOptions();

  if (!options?.googleSignIn) return null;

  return (
    <>
      <ButtonLink href={_GOOGLE_START_URL} leavesTheApp tone="outline" size="lg" isFullWidth>
        Continue with Google
      </ButtonLink>
      <p className="flex items-center gap-4 text-sm text-soft before:h-px before:flex-1 before:bg-line after:h-px after:flex-1 after:bg-line">
        or
      </p>
    </>
  );
}
