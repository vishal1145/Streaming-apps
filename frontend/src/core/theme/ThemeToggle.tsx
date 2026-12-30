"use client";

import { MoonIcon, SunIcon } from "@/shared/components/icons/themeIcons";
import { IconButton } from "@/shared/components/ui/IconButton";
import { useTheme } from "./useTheme";

export function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const isDark = theme === "dark";

  return (
    <IconButton label={isDark ? "Switch to the white theme" : "Switch to the dark theme"} onClick={toggle}>
      {isDark ? <SunIcon /> : <MoonIcon />}
    </IconButton>
  );
}
