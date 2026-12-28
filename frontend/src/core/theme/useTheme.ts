"use client";

import { useSyncExternalStore } from "react";
import { readSavedTheme, saveAndApplyTheme } from "./savedTheme";
import type { Theme } from "./types/theme";

const _listeners = new Set<() => void>();

function _subscribe(listener: () => void): () => void {
  _listeners.add(listener);
  return function unsubscribe() {
    _listeners.delete(listener);
  };
}

function _themeOnServer(): Theme {
  return "dark";
}

export function useTheme() {
  const theme = useSyncExternalStore(_subscribe, readSavedTheme, _themeOnServer);

  function toggleTheme() {
    saveAndApplyTheme(theme === "white" ? "dark" : "white");
    for (const listener of _listeners) listener();
  }

  return { theme, isWhite: theme === "white", toggleTheme };
}
