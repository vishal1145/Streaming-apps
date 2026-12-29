import type { ReactNode } from "react";

export type PageHeaderProps = Readonly<{ title: string; description?: string; actions?: ReactNode }>;

export type PageColumnsProps = Readonly<{ side?: ReactNode; sideLabel?: string; children: ReactNode }>;

export type SectionProps = Readonly<{
  title: string;
  note?: string;
  action?: ReactNode;
  className?: string;
  children: ReactNode;
}>;
