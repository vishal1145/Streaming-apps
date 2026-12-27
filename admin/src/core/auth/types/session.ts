import type * as zod from "zod";
import type { SIGNED_IN_USER_SCHEMA } from "../sessionSchemas";

export type SignedInUser = zod.infer<typeof SIGNED_IN_USER_SCHEMA>;

export type SessionStatus = "unknown" | "signedIn" | "signedOut";

export type SessionState = {
  status: SessionStatus;
  user: SignedInUser | null;
  establish: (user: SignedInUser) => void;
  clear: () => void;
};

export type SessionEndReason = "signedOut" | "expired";

export type SessionEvent = Readonly<{ type: "started" }> | Readonly<{ type: "ended"; reason: SessionEndReason }>;

export type SessionListener = (event: SessionEvent) => void;
