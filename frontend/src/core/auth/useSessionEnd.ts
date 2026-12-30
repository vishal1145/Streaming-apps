"use client";

import { useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";
import { armSessionGuard, onSessionEnded } from "./sessionEnded";
import { forgetViewer, useSession } from "./useSession";

export function useSessionEnd(): void {
  const queryClient = useQueryClient();
  const { status } = useSession();

  useEffect(() => {
    if (status === "signedIn") armSessionGuard();
  }, [status]);

  useEffect(() => onSessionEnded(() => forgetViewer(queryClient)), [queryClient]);
}
