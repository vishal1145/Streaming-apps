"use client";

import { useSession } from "@/core/auth";

const _NOBODY = "";

export function useViewerId() {
  const { viewer } = useSession();
  return { viewerId: viewer?.id ?? _NOBODY, isSignedIn: viewer !== null };
}
