"use client";

import { useSyncExternalStore } from "react";

function _subscribe(onChange: () => void): () => void {
  window.addEventListener("online", onChange);
  window.addEventListener("offline", onChange);
  return function unsubscribe() {
    window.removeEventListener("online", onChange);
    window.removeEventListener("offline", onChange);
  };
}

function _isOnline(): boolean {
  return window.navigator.onLine;
}

function _isOnlineOnServer(): boolean {
  return true;
}

export function useOnlineStatus(): boolean {
  return useSyncExternalStore(_subscribe, _isOnline, _isOnlineOnServer);
}
