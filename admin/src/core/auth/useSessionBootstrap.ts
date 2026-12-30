import { useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";
import { fetchSession } from "./fetchSession";
import { onSessionEnded } from "./sessionEnded";
import { useSessionStore } from "./sessionStore";

async function _restoreSession(): Promise<void> {
  const session = useSessionStore.getState();
  try {
    const user = await fetchSession();
    if (user) session.establish(user);
    else session.clear();
  } catch {
    session.clear();
  }
}

function _restoreWhenSignedOut(): void {
  if (useSessionStore.getState().status === "signedOut") void _restoreSession();
}

export function useSessionBootstrap(): void {
  const queryClient = useQueryClient();

  useEffect(() => {
    void _restoreSession();

    const stopFollowing = onSessionEnded(function forgetAdmin() {
      useSessionStore.getState().clear();
      queryClient.clear();
    });
    window.addEventListener("focus", _restoreWhenSignedOut);

    return function stopWatching() {
      stopFollowing();
      window.removeEventListener("focus", _restoreWhenSignedOut);
    };
  }, [queryClient]);
}
