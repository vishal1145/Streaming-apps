export type ErrorKind =
  | "network"
  | "authentication"
  | "authorization"
  | "validation"
  | "notFound"
  | "conflict"
  | "rateLimit"
  | "server"
  | "invalidReply"
  | "unknown";
