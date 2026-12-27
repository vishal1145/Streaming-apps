import { AppError } from "./AppError";

export function signInRequired(): AppError {
  return new AppError("authentication", "SIGN_IN_REQUIRED", "Please sign in to continue.");
}

export function accessDenied(): AppError {
  return new AppError("authorization", "ACCESS_DENIED", "You do not have access to this action.");
}

export function requestFromUnknownSite(): AppError {
  return new AppError("authorization", "UNKNOWN_SITE", "This request came from a site that is not allowed.");
}

export function notFound(thing: string): AppError {
  return new AppError("notFound", "NOT_FOUND", `${thing} was not found.`);
}

export function alreadyExists(thing: string): AppError {
  return new AppError("conflict", "ALREADY_EXISTS", `${thing} already exists.`);
}

export function invalidInput(message: string, details?: unknown): AppError {
  return new AppError("validation", "INVALID_INPUT", message, details);
}

export function tooManyAttempts(): AppError {
  return new AppError("rateLimit", "TOO_MANY_ATTEMPTS", "Too many attempts. Please wait a moment and try again.");
}

export function temporarilyUnavailable(): AppError {
  return new AppError("unavailable", "TEMPORARILY_UNAVAILABLE", "The service is busy. Please try again shortly.");
}
