import { describeError, STATUS_BY_ERROR_KIND } from "./describeError";
import type { ErrorReplySender, RequestAtFault } from "./types/error";

const _SERVER_ERROR_FLOOR = 500;

export function sendErrorReply(error: unknown, request: RequestAtFault, reply: ErrorReplySender): unknown {
  const { statusCode, ...description } = describeError(error);
  if (statusCode >= _SERVER_ERROR_FLOOR) request.log.error(error, "The request failed unexpectedly.");
  return reply.status(statusCode).send({ error: { ...description, requestId: request.id } });
}

export function sendUnknownAddressReply(request: RequestAtFault, reply: ErrorReplySender): unknown {
  return reply.status(STATUS_BY_ERROR_KIND.notFound).send({
    error: {
      code: "ADDRESS_NOT_FOUND",
      kind: "notFound",
      message: "This address does not exist.",
      requestId: request.id,
    },
  });
}
