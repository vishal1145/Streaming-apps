import { hasZodFastifySchemaValidationErrors } from "fastify-type-provider-zod";
import { AppError } from "./AppError";
import type { ErrorDescription, ErrorKind } from "./types/error";

const _CLIENT_ERROR_FLOOR = 400;
const _SERVER_ERROR_FLOOR = 500;
const _VALIDATION_MESSAGE = "Some details were not accepted. Please review and try again.";

export const STATUS_BY_ERROR_KIND: Readonly<Record<ErrorKind, number>> = {
  validation: 400,
  authentication: 401,
  authorization: 403,
  notFound: 404,
  conflict: 409,
  rateLimit: 429,
  unavailable: 503,
  internal: 500,
};

const _INTERNAL: ErrorDescription = {
  statusCode: STATUS_BY_ERROR_KIND.internal,
  code: "INTERNAL_ERROR",
  kind: "internal",
  message: "The server ran into a problem. Please try again shortly.",
};

const _UNAVAILABLE: ErrorDescription = {
  statusCode: STATUS_BY_ERROR_KIND.unavailable,
  code: "TEMPORARILY_UNAVAILABLE",
  kind: "unavailable",
  message: "The service is busy. Please try again shortly.",
};

const _DATABASE_ERRORS: Readonly<Record<string, ErrorDescription>> = {
  P2002: {
    statusCode: STATUS_BY_ERROR_KIND.conflict,
    code: "ALREADY_EXISTS",
    kind: "conflict",
    message: "That already exists.",
  },
  P2003: {
    statusCode: STATUS_BY_ERROR_KIND.conflict,
    code: "STILL_IN_USE",
    kind: "conflict",
    message: "This is still used somewhere else.",
  },
  P2025: {
    statusCode: STATUS_BY_ERROR_KIND.notFound,
    code: "NOT_FOUND",
    kind: "notFound",
    message: "We could not find what you were looking for.",
  },
  P1001: _UNAVAILABLE,
  P1002: _UNAVAILABLE,
  P1008: _UNAVAILABLE,
  P1017: _UNAVAILABLE,
  P2024: _UNAVAILABLE,
};

const _LOST_CONNECTION_CODES = new Set(["ECONNREFUSED", "ECONNRESET", "ETIMEDOUT", "ENOTFOUND"]);
const _DATABASE_ERROR_NAMES = new Set([
  "PrismaClientKnownRequestError",
  "PrismaClientInitializationError",
  "DriverAdapterError",
]);

const _CLIENT_ERRORS: Readonly<Record<number, Pick<ErrorDescription, "code" | "kind">>> = {
  401: { code: "SIGN_IN_REQUIRED", kind: "authentication" },
  403: { code: "ACCESS_DENIED", kind: "authorization" },
  404: { code: "NOT_FOUND", kind: "notFound" },
  409: { code: "CONFLICT", kind: "conflict" },
  413: { code: "REQUEST_TOO_LARGE", kind: "validation" },
  429: { code: "TOO_MANY_ATTEMPTS", kind: "rateLimit" },
};

const _UNACCEPTED_REQUEST: Pick<ErrorDescription, "code" | "kind"> = { code: "INVALID_REQUEST", kind: "validation" };

function _textOf(error: unknown, field: string): string | undefined {
  if (typeof error !== "object" || error === null) return undefined;
  const value = (error as Record<string, unknown>)[field];
  return typeof value === "string" ? value : undefined;
}

function _causeOf(error: unknown): unknown {
  return typeof error === "object" && error !== null ? (error as Record<string, unknown>)["cause"] : undefined;
}

function _describeDatabaseError(error: unknown): ErrorDescription | undefined {
  const code = _textOf(error, "code") ?? _textOf(_causeOf(error), "code");
  const name = _textOf(error, "name") ?? "";
  if (code !== undefined && _LOST_CONNECTION_CODES.has(code)) return _UNAVAILABLE;
  if (!_DATABASE_ERROR_NAMES.has(name)) return undefined;
  return (
    (code === undefined ? undefined : _DATABASE_ERRORS[code]) ??
    (name === "PrismaClientInitializationError" ? _UNAVAILABLE : undefined)
  );
}

function _describeClientError(error: unknown): ErrorDescription | undefined {
  if (!(error instanceof Error) || !("statusCode" in error)) return undefined;
  const { statusCode } = error;
  const isClientError =
    typeof statusCode === "number" && statusCode >= _CLIENT_ERROR_FLOOR && statusCode < _SERVER_ERROR_FLOOR;
  if (!isClientError) return undefined;
  return { statusCode, ...(_CLIENT_ERRORS[statusCode] ?? _UNACCEPTED_REQUEST), message: error.message };
}

export function describeError(error: unknown): ErrorDescription {
  if (error instanceof AppError) {
    return {
      statusCode: STATUS_BY_ERROR_KIND[error.kind],
      code: error.code,
      kind: error.kind,
      message: error.message,
      details: error.details,
    };
  }
  if (hasZodFastifySchemaValidationErrors(error)) {
    const rejectedFields = error.validation.map(({ instancePath, message }) => ({ field: instancePath, message }));
    return {
      statusCode: STATUS_BY_ERROR_KIND.validation,
      code: "INVALID_INPUT",
      kind: "validation",
      message: _VALIDATION_MESSAGE,
      details: rejectedFields,
    };
  }
  return _describeDatabaseError(error) ?? _describeClientError(error) ?? _INTERNAL;
}
