import { isAxiosError } from "axios";
import { AppError } from "./AppError";
import { KIND_BY_STATUS, MESSAGE_BY_KIND } from "./errorMessages";
import type { ErrorKind } from "./types/error";

const _SERVER_ERROR_FLOOR = 500;

function _kindOf(status: number): ErrorKind {
  return KIND_BY_STATUS[status] ?? (status >= _SERVER_ERROR_FLOOR ? "server" : "unknown");
}

function _serverMessage(body: unknown): string | undefined {
  if (typeof body !== "object" || body === null) return undefined;
  const message = (body as Record<string, unknown>)["message"];
  return typeof message === "string" && message.length > 0 ? message : undefined;
}

function _errorFromReply(status: number, body: unknown): AppError {
  const kind = _kindOf(status);
  return new AppError(kind, _serverMessage(body) ?? MESSAGE_BY_KIND[kind], status, body);
}

function _errorFromRequest(status: number | undefined, body: unknown): AppError {
  return status === undefined ? new AppError("network", MESSAGE_BY_KIND.network) : _errorFromReply(status, body);
}

export function normalizeError(cause: unknown): AppError {
  if (cause instanceof AppError) return cause;
  if (isAxiosError(cause)) return _errorFromRequest(cause.response?.status, cause.response?.data);
  if (cause instanceof Error && cause.message.length > 0) return new AppError("unknown", cause.message);
  return new AppError("unknown", MESSAGE_BY_KIND.unknown);
}
