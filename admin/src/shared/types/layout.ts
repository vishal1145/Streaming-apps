import type { ReactNode } from "react";

export type PageHeaderProps = Readonly<{ title: string; description?: string; actions?: ReactNode }>;
