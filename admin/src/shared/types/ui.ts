import type { ButtonHTMLAttributes, InputHTMLAttributes, ReactNode, Ref } from "react";

export type ButtonTone = "primary" | "solid" | "neutral" | "ghost" | "outline" | "danger";

export type ButtonSize = "sm" | "md" | "lg";

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  tone?: ButtonTone;
  size?: ButtonSize;
  isFullWidth?: boolean;
  isBusy?: boolean;
};

export type IconButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  label: string;
};

export type TextFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, "id"> & {
  label: string;
  error?: string;
  hint?: string;
  variant?: "default" | "code";
  ref?: Ref<HTMLInputElement>;
};

export type SvgIconProps = Readonly<{ className?: string; isFilled?: boolean; children: ReactNode }>;

export type IconProps = Readonly<{ className?: string }>;

export type GlyphIconProps = Readonly<{ className?: string; path: string }>;

export type ChipProps = Readonly<{ label: string; count?: number; isPressed: boolean; onPress: () => void }>;

export type ChipOption<Value extends string> = Readonly<{ value: Value; label: string; count?: number }>;

export type ChipGroupProps<Value extends string> = Readonly<{
  label: string;
  options: readonly ChipOption<Value>[];
  selected: Value;
  onSelect: (value: Value) => void;
  className?: string;
}>;

export type ThumbnailSize = "sm" | "md" | "full";

export type ThumbnailProps = Readonly<{
  imageUrl: string | null;
  alt?: string;
  size?: ThumbnailSize;
  className?: string;
}>;

export type ThumbnailTextProps = Readonly<{
  imageUrl: string | null;
  heading: string;
  note: string;
  size?: ThumbnailSize;
}>;

export type PersonTextProps = Readonly<{ name: string; note: string }>;

export type MoveButtonsProps = Readonly<{ name: string; onMove: (step: -1 | 1) => void }>;

export type StatusTone = "plain" | "ok" | "busy" | "warn" | "bad";

export type StatusTextProps = Readonly<{ text: string; tone?: StatusTone }>;

export type MeterProps = Readonly<{ label: string; value: number; max: number; valueText: string }>;

export type TabItem = Readonly<{ id: string; label: string }>;

export type TabsProps = Readonly<{
  label: string;
  tabs: readonly TabItem[];
  activeId: string;
  onSelect: (tabId: string) => void;
}>;

export type AvatarProps = Readonly<{ name: string; className?: string }>;
