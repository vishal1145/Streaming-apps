import { readStoredValue, writeStoredValue } from "@/shared/lib/safeStorage";
import type { ThemeName } from "./types/theme";

export const THEME_STORAGE_KEY = "kissa-admin:theme";

export function parseTheme(value: string | null): ThemeName | null {
  return value === "light" || value === "dark" ? value : null;
}

function _readStoredTheme(): ThemeName | null {
  return parseTheme(readStoredValue(THEME_STORAGE_KEY));
}

export function readInitialTheme(): ThemeName {
  const systemTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  return _readStoredTheme() ?? systemTheme;
}

export function writeStoredTheme(theme: ThemeName): void {
  writeStoredValue(THEME_STORAGE_KEY, theme);
}
