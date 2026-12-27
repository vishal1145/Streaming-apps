import type { UseQueryResult } from "@tanstack/react-query";
import type { ReactNode } from "react";

export type PageMessageProps = Readonly<{ text: string; tone?: "plain" | "error"; onRetry?: () => void }>;

export type QueryStateViewProps<Data> = Readonly<{
  query: UseQueryResult<Data>;
  loadingView?: ReactNode;
  emptyView?: ReactNode;
  isEmpty?: (data: Data) => boolean;
  children: (data: Data) => ReactNode;
}>;

export type Toast = Readonly<{ id: number; text: string }>;

export type ToastState = {
  toasts: readonly Toast[];
  add: (toast: Toast) => void;
  remove: (toastId: number) => void;
};
