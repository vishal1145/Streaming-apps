import type { UseQueryResult } from "@tanstack/react-query";
import type { ReactNode } from "react";

export type SkeletonProps = Readonly<{ className?: string }>;

export type PageMessageProps = Readonly<{
  text: string;
  tone?: "plain" | "error";
  onRetry?: () => void;
}>;

export type QueryStateViewProps<Data> = Readonly<{
  query: UseQueryResult<Data>;
  loadingView?: ReactNode;
  emptyView?: ReactNode;
  isEmpty?: (data: Data) => boolean;
  children: (data: Data) => ReactNode;
}>;

export type NotifyOptions = Readonly<{ description?: string; durationMs?: number }>;
