import type { ButtonHTMLAttributes, ReactNode } from "react";

export type ClassValue = string | false | null | undefined;

export type ButtonTone = "solid" | "accent" | "quiet" | "ghost" | "outline";

export type ButtonSize = "sm" | "md" | "lg";

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  tone?: ButtonTone;
  size?: ButtonSize;
  isFullWidth?: boolean;
  isBusy?: boolean;
};

export type IconButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & { label: string };

export type ChipProps = Readonly<{ label: string; isPressed: boolean; onPress: () => void }>;

export type SkeletonProps = Readonly<{ className?: string }>;

export type AvatarProps = Readonly<{ name: string; className?: string }>;

export type SvgIconProps = Readonly<{ className?: string; isFilled?: boolean; children: ReactNode }>;

export type IconProps = Readonly<{ className?: string }>;

export type PosterProps = Readonly<{
  title: string;
  imageUrl: string;
  label?: string;
  focusPercent?: number;
  sizes?: string;
}>;

export type ShelfProps = Readonly<{ title: string; action?: ReactNode; children: ReactNode }>;
