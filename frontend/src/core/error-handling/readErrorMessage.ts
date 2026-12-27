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

export function readErrorMessage(error: unknown): string {
  if (error instanceof ApiError) return _messageForStatus(error.status);
  if (error instanceof InvalidServerDataError) return INVALID_DATA_MESSAGE;
  if (error instanceof TypeError) return NETWORK_MESSAGE;
  return UNKNOWN_MESSAGE;
}
