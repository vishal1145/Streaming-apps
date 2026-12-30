import { AppError } from "./AppError";
import { errorKindToMessage } from "./errorCatalog";

export class NetworkError extends AppError {
  constructor(message = errorKindToMessage.network) {
    super("network", message);
  }
}

export class AuthenticationError extends AppError {
  constructor(message = errorKindToMessage.authentication) {
    super("authentication", message, 401);
  }
}

export class AuthorizationError extends AppError {
  constructor(message = errorKindToMessage.authorization) {
    super("authorization", message, 403);
  }
}

export class NotFoundError extends AppError {
  constructor(resourceName: string) {
    super("notFound", `${resourceName} not found`, 404);
  }
}

export class ValidationError extends AppError {
  constructor(message = errorKindToMessage.validation) {
    super("validation", message, 400);
  }
}

export class ConflictError extends AppError {
  constructor(message = errorKindToMessage.conflict) {
    super("conflict", message, 409);
  }
}

export class RateLimitError extends AppError {
  constructor(message = errorKindToMessage.rateLimit) {
    super("rateLimit", message, 429);
  }
}

export class ServerError extends AppError {
  constructor(message = errorKindToMessage.server) {
    super("server", message, 500);
  }
}
