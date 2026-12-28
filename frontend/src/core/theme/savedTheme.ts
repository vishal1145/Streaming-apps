import { readStored, writeStored } from "@/core/storage";
import type { Theme } from "./types/theme";

const _THEME_KEY = "kissa:theme";
const _WHITE_CLASS = "light";

export const APPLY_SAVED_THEME_SCRIPT = `try{if(localStorage.getItem("${_THEME_KEY}")==="white")document.documentElement.classList.add("${_WHITE_CLASS}")}catch{}`;

export function readSavedTheme(): Theme {
  return readStored(_THEME_KEY) === "white" ? "white" : "dark";
}

export function saveAndApplyTheme(theme: Theme): void {
  writeStored(_THEME_KEY, theme);
  document.documentElement.classList.toggle(_WHITE_CLASS, theme === "white");
}
