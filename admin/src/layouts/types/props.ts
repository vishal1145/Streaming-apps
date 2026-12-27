import type { ReactNode } from "react";
import type { SignedInUser } from "@/core/auth/types/session";
import type { AdminModule, NavigationEntry } from "@/core/navigation/types/module";

export type AdminShellProps = Readonly<{ adminModules: readonly AdminModule[] }>;

export type RailLabelProps = Readonly<{ className?: string; children: ReactNode }>;

export type RailNavigationProps = Readonly<{ entries: readonly NavigationEntry[]; onNavigate: () => void }>;

export type RailAccountProps = Readonly<{ user: SignedInUser }>;

export type RailBrandProps = Readonly<{ isPinned: boolean; onTogglePin: () => void }>;

export type RailState = Readonly<{
  isPinned: boolean;
  isOpen: boolean;
  isMobileOpen: boolean;
  togglePin: () => void;
  setIsHovered: (isHovered: boolean) => void;
  setIsMobileOpen: (isMobileOpen: boolean) => void;
}>;

export type RailProps = Readonly<{ rail: RailState; entries: readonly NavigationEntry[]; user: SignedInUser | null }>;

export type ShellHeaderProps = Readonly<{ onOpenMenu: () => void }>;
