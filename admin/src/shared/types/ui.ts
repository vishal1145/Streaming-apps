import type { ButtonHTMLAttributes, InputHTMLAttributes, ReactNode, Ref } from "react";

export type ButtonTone = "primary" | "neutral" | "danger";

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
