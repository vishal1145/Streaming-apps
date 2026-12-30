import type { FilmProps } from "@/features/catalog";

export type JumpButtonProps = Readonly<{ seconds: number; className?: string }>;

export type StepButtonProps = Readonly<{ step: -1 | 1 }>;

export type QualityMenuProps = Readonly<{ isOpen: boolean; onOpenChange: (isOpen: boolean) => void }>;

export type BigScreenControlsProps = FilmProps &
  Readonly<{
    isMenuOpen: boolean;
    onMenuOpenChange: (isOpen: boolean) => void;
  }>;

export type ScreenPressOptions = Readonly<{ isMenuOpen: boolean; closeMenu: () => void; onTap: () => void }>;

export type ControlsVisibility = Readonly<{ isShown: boolean; show: () => void; hide: () => void }>;

export type KeyActions = Readonly<Record<string, () => void>>;
