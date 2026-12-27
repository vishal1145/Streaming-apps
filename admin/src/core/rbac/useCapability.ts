import { useSessionStore } from "@/core/auth/sessionStore";
import { allowsCapability } from "./accessPolicy";
import type { Capability } from "./types/access";

export function useCapability(capability: Capability): boolean {
  const user = useSessionStore((session) => session.user);
  return user !== null && allowsCapability(user.role, capability);
}
