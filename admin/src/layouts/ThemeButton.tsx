import { useTheme } from "@/core/theme/useTheme";
import { MoonIcon, SunIcon } from "@/shared/components/icons/shellIcons";
import { IconButton } from "@/shared/components/ui/IconButton";
import { classNames } from "@/shared/lib/classNames";
import type { IconProps } from "@/shared/types";

export function ThemeButton({ className }: IconProps) {
  const theme = useTheme();

  return (
    <IconButton
      label={theme.isDark ? "Switch to white theme" : "Switch to dark theme"}
      className={classNames("bg-transparent hover:bg-tile", className)}
      onClick={theme.toggleTheme}
    >
      {theme.isDark ? <SunIcon /> : <MoonIcon />}
    </IconButton>
  );
}
