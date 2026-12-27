"use client";

import { useEffect, useSyncExternalStore } from "react";
import { readStored, writeStored } from "@/core/storage";
import type { Theme } from "./types/theme";

const _THEME_KEY = "kissa:theme";
const _WHITE_CLASS = "light";
const _listeners = new Set<() => void>();

function _subscribe(listener: () => void): () => void {
  _listeners.add(listener);
  return function unsubscribe() {
    _listeners.delete(listener);
  };
}

function _storedTheme(): Theme {
  return readStored(_THEME_KEY) === "white" ? "white" : "dark";
}

function _themeOnServer(): Theme {
  return "dark";
}

export function useTheme() {
  const theme = useSyncExternalStore(_subscribe, _storedTheme, _themeOnServer);

  useEffect(() => {
    document.documentElement.classList.toggle(_WHITE_CLASS, theme === "white");
  }, [theme]);

  function toggleTheme() {
    writeStored(_THEME_KEY, theme === "white" ? "dark" : "white");
    for (const listener of _listeners) listener();
  }

  return { theme, isWhite: theme === "white", toggleTheme };
}
