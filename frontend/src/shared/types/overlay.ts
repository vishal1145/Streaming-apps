import type { ReactNode } from "react";

export type DialogProps = Readonly<{
  isOpen: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
  footer?: ReactNode;
}>;

export type ModalFrameProps = Readonly<{
  isOpen: boolean;
  onClose: () => void;
  className?: string;
  children: ReactNode;
  "aria-label"?: string;
  "aria-labelledby"?: string;
}>;
