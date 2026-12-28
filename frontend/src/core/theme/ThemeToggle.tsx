"use client";

import { MoonIcon, SunIcon } from "@/shared/components/icons/themeIcons";
import { IconButton } from "@/shared/components/ui/IconButton";
import { useTheme } from "./useTheme";

export function ThemeToggle() {
  const { isWhite, toggleTheme } = useTheme();

  return (
    <IconButton label={isWhite ? "Switch to the dark theme" : "Switch to the white theme"} onClick={toggleTheme}>
      {isWhite ? <MoonIcon /> : <SunIcon />}
    </IconButton>
  );
}
