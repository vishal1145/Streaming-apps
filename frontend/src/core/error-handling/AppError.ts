import type { ErrorKind } from "./types/error";

export class AppError extends Error {
  readonly kind: ErrorKind;
  readonly status?: number;
  readonly details?: unknown;

  constructor(kind: ErrorKind, message: string, status?: number, details?: unknown) {
    super(message);
    this.name = "AppError";
    this.kind = kind;
    this.status = status;
    this.details = details;
  }
}
