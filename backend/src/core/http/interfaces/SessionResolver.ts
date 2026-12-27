import type { SessionIdentity } from "../types/session";

export type SessionResolver = (sessionToken: string) => Promise<SessionIdentity | null>;
