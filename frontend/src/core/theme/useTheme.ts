"use client";

import { useWorkspaceStore } from "@/core/store/workspaceStore";
import { writeStoredTheme } from "./themeStorage";

export function useTheme() {
  const { theme, changeTheme } = useWorkspaceStore();

  function toggle() {
    const next = theme === "dark" ? "light" : "dark";
    changeTheme(next);
    writeStoredTheme(next);
  }

  return { theme, toggle };
}
