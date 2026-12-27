import type { ErrorKind } from "./types/error";

export const MESSAGE_BY_KIND: Record<ErrorKind, string> = {
  network: "We could not reach the server.",
  authentication: "Your session has ended. Please sign in again.",
  authorization: "You do not have access to this action.",
  validation: "Some details were not accepted. Please review and try again.",
  notFound: "We could not find what you were looking for.",
  conflict: "This action conflicts with the current state.",
  rateLimit: "Too many attempts. Please wait a moment and retry.",
  server: "The server ran into a problem. Please try again shortly.",
  invalidReply: "The server sent something this app did not expect.",
  unknown: "Something went wrong.",
};

export const KIND_BY_STATUS: Readonly<Record<number, ErrorKind>> = {
  400: "validation",
  401: "authentication",
  403: "authorization",
  404: "notFound",
  409: "conflict",
  422: "validation",
  429: "rateLimit",
};
