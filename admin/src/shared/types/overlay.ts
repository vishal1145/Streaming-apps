import type { ReactNode } from "react";

export type DialogProps = Readonly<{
  isOpen: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
  footer?: ReactNode;
}>;

export type ConfirmDialogProps = Readonly<{
  isOpen: boolean;
  title: string;
  message: string;
  confirmLabel: string;
  isDangerous?: boolean;
  isBusy?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}>;
