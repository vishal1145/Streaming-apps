import type { DataOf } from "@/core/http/types/api";

export type SignedInUser = NonNullable<DataOf<"/auth/session">>;

export type SessionStatus = "unknown" | "signedIn" | "signedOut";

export type SessionState = {
  status: SessionStatus;
  user: SignedInUser | null;
  establish: (user: SignedInUser) => void;
  clear: () => void;
};
