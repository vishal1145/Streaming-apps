import type { ReactNode } from "react";

export type ErrorKind =
  | "network"
  | "authentication"
  | "authorization"
  | "validation"
  | "notFound"
  | "conflict"
  | "rateLimit"
  | "server"
  | "invalidReply"
  | "unknown";

export type ErrorBoundaryProps = Readonly<{ fallback: ReactNode; children: ReactNode }>;

export type ErrorBoundaryState = Readonly<{ hasFailed: boolean }>;
