import { useTheme } from "@/core/theme/useTheme";
import { MenuIcon, MoonIcon, SunIcon } from "@/shared/components/icons/shellIcons";
import { IconButton } from "@/shared/components/ui/IconButton";
import type { ShellHeaderProps } from "./types/props";

export function ShellHeader({ onOpenMenu }: ShellHeaderProps) {
  const theme = useTheme();

  return (
    <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center gap-3 border-b border-zinc-200 bg-white px-4 sm:px-6 dark:border-white/6 dark:bg-ink-900">
      <IconButton label="Open menu" className="md:hidden" onClick={onOpenMenu}>
        <MenuIcon />
      </IconButton>
      <div className="ml-auto">
        <IconButton label={theme.isDark ? "Switch to light theme" : "Switch to dark theme"} onClick={theme.toggleTheme}>
          {theme.isDark ? <SunIcon /> : <MoonIcon />}
        </IconButton>
      </div>
    </header>
  );
}
