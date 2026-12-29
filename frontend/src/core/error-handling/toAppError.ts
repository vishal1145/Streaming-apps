import { isAxiosError } from "axios";
import { AppError } from "./AppError";
import { KIND_BY_STATUS, MESSAGE_BY_KIND } from "./errorCatalog";
import type { ErrorKind } from "./types/error";

const _SERVER_ERROR_FLOOR = 500;

function _kindOf(status: number): ErrorKind {
  return KIND_BY_STATUS[status] ?? (status >= _SERVER_ERROR_FLOOR ? "server" : "unknown");
}

function _messageFromServer(body: unknown): string | undefined {
  const hasMessage = typeof body === "object" && body !== null && "message" in body;
  return hasMessage && typeof body.message === "string" && body.message.length > 0 ? body.message : undefined;
}

function _errorFromReply(status: number, body: unknown): AppError {
  const kind = _kindOf(status);
  const serverMessage = kind === "server" ? undefined : _messageFromServer(body);
  return new AppError(kind, serverMessage ?? MESSAGE_BY_KIND[kind], status, body);
}

export function toAppError(cause: unknown): AppError {
  if (cause instanceof AppError) return cause;
  if (!isAxiosError(cause)) return new AppError("unknown", MESSAGE_BY_KIND.unknown);
  if (cause.response === undefined) return new AppError("network", MESSAGE_BY_KIND.network);
  return _errorFromReply(cause.response.status, cause.response.data);
}
