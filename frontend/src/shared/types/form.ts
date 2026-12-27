import type { InputHTMLAttributes, ReactNode, Ref } from "react";

export type FieldTexts = Readonly<{ label: string; error?: string; hint?: string }>;

export type FieldControlProps = Readonly<{
  id: string;
  "aria-invalid": true | undefined;
  "aria-describedby": string | undefined;
}>;

export type FieldShellProps = FieldTexts & Readonly<{ children: (control: FieldControlProps) => ReactNode }>;

export type TextFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, "id"> &
  FieldTexts & { variant?: "default" | "code"; ref?: Ref<HTMLInputElement> };
