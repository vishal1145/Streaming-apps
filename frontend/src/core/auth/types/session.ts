import type * as zod from "zod";
import type { VIEWER_SCHEMA } from "../sessionSchemas";

export type Viewer = zod.infer<typeof VIEWER_SCHEMA>;

export type SessionStatus = "unknown" | "signedIn" | "guest";

export type SessionState = {
  status: SessionStatus;
  viewer: Viewer | null;
  establish: (viewer: Viewer) => void;
  clear: () => void;
};

export type SessionEndReason = "signedOut" | "expired";

export type SessionEvent = Readonly<{ type: "started" }> | Readonly<{ type: "ended"; reason: SessionEndReason }>;

export type SessionListener = (event: SessionEvent) => void;
