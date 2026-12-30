export type SessionEndReason = "logout" | "expired";

export type SessionEndListener = (reason: SessionEndReason) => void;
