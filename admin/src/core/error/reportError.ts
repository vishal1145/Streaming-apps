import type { AppError } from "./AppError";

export function reportError(error: AppError): void {
  console.error(`[${error.kind}] ${error.message}`, error.details ?? "");
}
