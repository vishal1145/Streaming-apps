import type { Role } from "@/shared/types";

export type SessionIdentity = Readonly<{ userId: string; role: Role }>;
