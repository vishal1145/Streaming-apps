import type { ReactNode } from "react";

export type DialogProps = Readonly<{
  isOpen: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
  footer?: ReactNode;
}>;
