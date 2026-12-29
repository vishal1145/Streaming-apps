import type { ReactNode, Ref, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";

export type FieldTexts = Readonly<{ label: string; error?: string; hint?: string }>;

export type FieldControlProps = Readonly<{
  id: string;
  "aria-invalid": true | undefined;
  "aria-describedby": string | undefined;
}>;

export type FieldShellProps = FieldTexts & Readonly<{ children: (control: FieldControlProps) => ReactNode }>;

export type SelectOption = Readonly<{ value: string; label: string }>;

export type SelectFieldProps = Omit<SelectHTMLAttributes<HTMLSelectElement>, "id"> &
  FieldTexts & { options: readonly SelectOption[]; ref?: Ref<HTMLSelectElement> };

export type TextAreaFieldProps = Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "id"> &
  FieldTexts & { ref?: Ref<HTMLTextAreaElement> };

export type SearchFieldProps = Readonly<{
  label: string;
  value: string;
  onValueChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}>;

export type SwitchProps = Readonly<{
  label: string;
  isLabelHidden?: boolean;
  description?: string;
  isOn: boolean;
  onToggle: (isOn: boolean) => void;
  isDisabled?: boolean;
}>;

export type CheckboxProps = Readonly<{
  label: string;
  isLabelHidden?: boolean;
  isChecked: boolean;
  isPartlyChecked?: boolean;
  onToggle: (isChecked: boolean) => void;
}>;
