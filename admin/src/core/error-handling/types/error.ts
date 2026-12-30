import type { ReactNode } from "react";
import type { components } from "@/contract/api";
import type { ERROR_CODES } from "../errorCodes";

export type ErrorKind =
  | "network"
  | "authentication"
  | "authorization"
  | "validation"
  | "notFound"
  | "conflict"
  | "rateLimit"
  | "server"
  | "unknown";

export type ErrorCode = (typeof ERROR_CODES)[keyof typeof ERROR_CODES];

export type ErrorReply = Partial<components["schemas"]["ErrorReply"]>;

export type ErrorBoundaryProps = Readonly<{ children: ReactNode; fallback: ReactNode; name?: string }>;

export type ErrorBoundaryState = Readonly<{ hasError: boolean }>;
