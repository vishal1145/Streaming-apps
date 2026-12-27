import { useEffect, useState } from "react";
import { readStored, writeStored } from "@/core/storage/browserStorage";
import type { ThemePreference } from "./types/theme";

const _THEME_KEY = "kissa-admin:theme";
const _DARK_QUERY = "(prefers-color-scheme: dark)";

function _storedPreference(): ThemePreference {
  const stored = readStored(_THEME_KEY);
  return stored === "light" || stored === "dark" ? stored : "system";
}

function _isDark(preference: ThemePreference): boolean {
  return preference === "dark" || (preference === "system" && window.matchMedia(_DARK_QUERY).matches);
}

function _applyTheme(preference: ThemePreference): void {
  document.documentElement.classList.toggle("dark", _isDark(preference));
}

export function useTheme() {
  const [preference, setPreference] = useState<ThemePreference>(_storedPreference);

  useEffect(() => {
    _applyTheme(preference);
    writeStored(_THEME_KEY, preference);
  }, [preference]);

  useEffect(() => {
    if (preference !== "system") return undefined;
    const systemTheme = window.matchMedia(_DARK_QUERY);
    function followSystem() {
      _applyTheme("system");
    }
    systemTheme.addEventListener("change", followSystem);
    return () => systemTheme.removeEventListener("change", followSystem);
  }, [preference]);

  const isDark = _isDark(preference);

  function toggleTheme() {
    setPreference(isDark ? "light" : "dark");
  }

  return { preference, isDark, toggleTheme, setPreference };
}
