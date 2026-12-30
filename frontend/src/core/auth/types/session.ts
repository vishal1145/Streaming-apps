import type { DataOf } from "@/core/http/types/api";

export type Viewer = NonNullable<DataOf<"/auth/session">>;

export type Session =
  | Readonly<{ status: "checking"; viewer: null }>
  | Readonly<{ status: "signedIn"; viewer: Viewer }>
  | Readonly<{ status: "guest"; viewer: null }>;

export type SessionStatus = Session["status"];
