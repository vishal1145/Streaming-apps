import axios from "axios";
import { AppError } from "./AppError";
import { errorKindToMessage, httpStatusToErrorKind } from "./errorCatalog";
import type { ErrorKind, ErrorReply } from "./types/error";

const _SERVER_ERROR_FLOOR = 500;

function _classifyStatus(status: number): ErrorKind {
  return httpStatusToErrorKind[status] ?? (status >= _SERVER_ERROR_FLOOR ? "server" : "unknown");
}

export function messageFromBody(body: ErrorReply | undefined): string | undefined {
  return body?.error?.message;
}

export function toAppError(cause: unknown): AppError {
  if (cause instanceof AppError) return cause;
  if (!axios.isAxiosError<ErrorReply>(cause)) return new AppError("unknown", errorKindToMessage.unknown);
  if (cause.response === undefined) return new AppError("network", errorKindToMessage.network);

  const { status, statusText, data } = cause.response;
  const kind = _classifyStatus(status);
  const serverMessage = kind === "server" ? undefined : messageFromBody(data);
  return new AppError(kind, serverMessage ?? errorKindToMessage[kind], status, data, statusText);
}
