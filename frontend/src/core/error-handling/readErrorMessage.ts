import { ApiError } from "./ApiError";
import {
  INVALID_DATA_MESSAGE,
  MESSAGE_BY_STATUS,
  NETWORK_MESSAGE,
  SERVER_MESSAGE,
  UNKNOWN_MESSAGE,
} from "./errorMessages";
import { InvalidServerDataError } from "./InvalidServerDataError";

const _SERVER_ERROR_FLOOR = 500;

function _messageForStatus(status: number): string {
  return MESSAGE_BY_STATUS[status] ?? (status >= _SERVER_ERROR_FLOOR ? SERVER_MESSAGE : UNKNOWN_MESSAGE);
}

function _messageFromServer(body: string): string | undefined {
  try {
    const parsed: unknown = JSON.parse(body);
    const hasMessage = typeof parsed === "object" && parsed !== null && "message" in parsed;
    return hasMessage && typeof parsed.message === "string" && parsed.message.length > 0 ? parsed.message : undefined;
  } catch {
    return undefined;
  }
}

export function readErrorMessage(error: unknown): string {
  if (error instanceof ApiError) {
    const isOurMistake = error.status >= _SERVER_ERROR_FLOOR;
    return (isOurMistake ? undefined : _messageFromServer(error.body)) ?? _messageForStatus(error.status);
  }
  if (error instanceof InvalidServerDataError) return INVALID_DATA_MESSAGE;
  if (error instanceof TypeError) return NETWORK_MESSAGE;
  return UNKNOWN_MESSAGE;
}
