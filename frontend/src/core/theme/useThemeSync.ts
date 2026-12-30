"use client";

import { useEffect } from "react";
import { useWorkspaceStore } from "@/core/store/workspaceStore";
import { parseTheme, readInitialTheme, THEME_STORAGE_KEY } from "./themeStorage";
import type { ThemeName } from "./types/theme";

function _applyThemeClass({ theme }: Readonly<{ theme: ThemeName }>): void {
  const root = document.documentElement;
  root.classList.add("theme-switching");
  root.classList.toggle("dark", theme === "dark");
  root.classList.toggle("light", theme === "light");
  window.requestAnimationFrame(() => root.classList.remove("theme-switching"));
}

export function useThemeSync(): void {
  useEffect(() => {
    const { changeTheme } = useWorkspaceStore.getState();

    function followOtherTabs({ key, newValue }: StorageEvent) {
      const incoming = key === THEME_STORAGE_KEY ? parseTheme(newValue) : null;
      if (incoming) changeTheme(incoming);
    }

    const stopApplying = useWorkspaceStore.subscribe(_applyThemeClass);
    window.addEventListener("storage", followOtherTabs);
    changeTheme(readInitialTheme());

    return function stopSyncing() {
      stopApplying();
      window.removeEventListener("storage", followOtherTabs);
    };
  }, []);
}
