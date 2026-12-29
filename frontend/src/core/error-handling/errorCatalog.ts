import type { ErrorKind } from "./types/error";

export const KIND_BY_STATUS: Readonly<Record<number, ErrorKind>> = {
  400: "validation",
  401: "authentication",
  403: "authorization",
  404: "notFound",
  409: "conflict",
  422: "validation",
  429: "rateLimit",
};

export const MESSAGE_BY_KIND: Readonly<Record<ErrorKind, string>> = {
  network: "We could not reach the server.",
  authentication: "Please sign in to continue.",
  authorization: "You do not have access to this.",
  validation: "Some details were not accepted. Please review and try again.",
  notFound: "We could not find what you were looking for.",
  conflict: "This action conflicts with the current state.",
  rateLimit: "Too many attempts. Please wait a moment and retry.",
  server: "The server ran into a problem. Please try again shortly.",
  invalidReply: "The server sent something this app did not expect.",
  unknown: "Something went wrong.",
};
