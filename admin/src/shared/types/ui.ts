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

export type ChipProps = Readonly<{ label: string; isPressed: boolean; onPress: () => void }>;

export type StatusTone = "plain" | "ok" | "warn" | "bad";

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
