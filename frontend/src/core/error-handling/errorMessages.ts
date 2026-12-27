export const NETWORK_MESSAGE = "We could not reach the server.";

export const INVALID_DATA_MESSAGE = "The server sent something this app did not expect.";

export const UNKNOWN_MESSAGE = "Something went wrong.";

export const SERVER_MESSAGE = "The server ran into a problem. Please try again shortly.";

export const MESSAGE_BY_STATUS: Readonly<Record<number, string>> = {
  400: "Some details were not accepted. Please review and try again.",
  401: "Please sign in to continue.",
  403: "You do not have access to this.",
  404: "We could not find what you were looking for.",
  409: "This action conflicts with the current state.",
  422: "Some details were not accepted. Please review and try again.",
  429: "Too many attempts. Please wait a moment and retry.",
};
