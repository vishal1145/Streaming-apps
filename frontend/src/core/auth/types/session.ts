import type * as zod from "zod";
import type { VIEWER_SCHEMA } from "../sessionSchemas";

export type Viewer = zod.infer<typeof VIEWER_SCHEMA>;

export type Session =
  | Readonly<{ status: "checking"; viewer: null }>
  | Readonly<{ status: "signedIn"; viewer: Viewer }>
  | Readonly<{ status: "guest"; viewer: null }>;

export type SessionStatus = Session["status"];
