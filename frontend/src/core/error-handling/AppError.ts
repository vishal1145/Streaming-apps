import { ERROR_CODES } from "./errorCodes";
import type { ErrorCode, ErrorKind } from "./types/error";

const _KIND_TO_CODE: Readonly<Record<ErrorKind, ErrorCode>> = {
  network: ERROR_CODES.NETWORK,
  authentication: ERROR_CODES.UNAUTHORIZED,
  authorization: ERROR_CODES.FORBIDDEN,
  validation: ERROR_CODES.VALIDATION,
  notFound: ERROR_CODES.NOT_FOUND,
  conflict: ERROR_CODES.CONFLICT,
  rateLimit: ERROR_CODES.RATE_LIMITED,
  server: ERROR_CODES.SERVER,
  unknown: ERROR_CODES.UNKNOWN,
};

export class AppError extends Error {
  readonly kind: ErrorKind;
  readonly code: ErrorCode;
  readonly status?: number;
  readonly details?: unknown;
  readonly statusText?: string;

  constructor(kind: ErrorKind, message: string, status?: number, details?: unknown, statusText?: string) {
    super(message);
    this.name = "AppError";
    this.kind = kind;
    this.code = _KIND_TO_CODE[kind];
    this.status = status;
    this.details = details;
    this.statusText = statusText;
  }
}

export function isAppError(value: unknown): value is AppError {
  return value instanceof AppError;
}
