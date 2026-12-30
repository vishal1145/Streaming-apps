import { useTheme } from "@/core/theme/useTheme";
import { MoonIcon, SunIcon } from "@/shared/components/icons/shellIcons";
import { IconButton } from "@/shared/components/ui/IconButton";
import { classNames } from "@/shared/lib/classNames";
import type { IconProps } from "@/shared/types";

export function ThemeButton({ className }: IconProps) {
  const { theme, toggle } = useTheme();
  const isDark = theme === "dark";

  return (
    <IconButton
      label={isDark ? "Switch to white theme" : "Switch to dark theme"}
      className={classNames("bg-transparent hover:bg-tile", className)}
      onClick={toggle}
    >
      {isDark ? <SunIcon /> : <MoonIcon />}
    </IconButton>
  );
}
