"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

export function useRedirectWhen(shouldLeave: boolean, address: string): void {
  const router = useRouter();

  useEffect(() => {
    if (shouldLeave) router.replace(address);
  }, [shouldLeave, router, address]);
}
