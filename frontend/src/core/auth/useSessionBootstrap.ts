"use client";

import { useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";
import { fetchSession } from "./fetchSession";
import { onSessionEvent } from "./sessionEvents";
import { useSessionStore } from "./sessionStore";

async function _restoreSession(): Promise<void> {
  const session = useSessionStore.getState();
  try {
    const viewer = await fetchSession();
    if (viewer) session.establish(viewer);
    else session.clear();
  } catch {
    session.clear();
  }
}

export function useSessionBootstrap(): void {
  const queryClient = useQueryClient();

  useEffect(() => {
    void _restoreSession();

    return onSessionEvent(function followOtherTabs(event) {
      if (event.type === "started") {
        void _restoreSession();
        return;
      }
      useSessionStore.getState().clear();
      queryClient.clear();
    });
  }, [queryClient]);
}
