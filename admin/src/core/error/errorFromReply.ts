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

export function errorFromReply(status: number, body: unknown): AppError {
  const kind = _kindOf(status);
  return new AppError(kind, _serverMessage(body) ?? MESSAGE_BY_KIND[kind], status, body);
}
