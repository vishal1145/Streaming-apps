import { AppError } from "./AppError";
import { MESSAGE_BY_KIND } from "./errorMessages";

export function normalizeError(cause: unknown): AppError {
  if (cause instanceof AppError) return cause;
  if (cause instanceof TypeError) return new AppError("network", MESSAGE_BY_KIND.network);
  if (cause instanceof Error && cause.message.length > 0) return new AppError("unknown", cause.message);
  return new AppError("unknown", MESSAGE_BY_KIND.unknown);
}
