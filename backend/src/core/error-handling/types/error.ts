export type ErrorKind =
  | "validation"
  | "authentication"
  | "authorization"
  | "notFound"
  | "conflict"
  | "rateLimit"
  | "unavailable"
  | "internal";

export type ErrorDescription = Readonly<{
  statusCode: number;
  code: string;
  kind: ErrorKind;
  message: string;
  details?: unknown;
}>;

export type RequestAtFault = Readonly<{ id: string; log: { error: (error: unknown, message: string) => void } }>;

export type ErrorReplySender = Readonly<{ status: (statusCode: number) => { send: (body: unknown) => unknown } }>;
