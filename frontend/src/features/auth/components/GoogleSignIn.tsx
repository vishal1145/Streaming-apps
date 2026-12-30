"use client";

import { ButtonLink } from "@/shared/components/ui/ButtonLink";
import { useSignInOptions } from "../queries/useSignInOptions";
import { googleStartAddressFor } from "../lib/googleStartAddress";
import type { GoogleSignInProps } from "../types/props";

export function GoogleSignIn({ nextPath }: GoogleSignInProps) {
  const { data: options } = useSignInOptions();

  if (!options?.googleSignIn) return null;

  return (
    <>
      <ButtonLink href={googleStartAddressFor(nextPath)} leavesTheApp tone="outline" size="lg" isFullWidth>
        Continue with Google
      </ButtonLink>
      <p className="flex items-center gap-4 text-sm text-soft before:h-px before:flex-1 before:bg-line after:h-px after:flex-1 after:bg-line">
        or
      </p>
    </>
  );
}
