import { allowsCapability } from "@/core/rbac/accessPolicy";
import type { UserRole } from "@/core/rbac/types/access";
import type { AdminModule, NavigationEntry } from "./types/module";

function _entriesOf(adminModule: AdminModule): NavigationEntry[] {
  return (adminModule.navigation ?? []).map((entry) => ({
    ...entry,
    capability: entry.capability ?? adminModule.capability,
  }));
}

export function listNavigation(adminModules: readonly AdminModule[], role: UserRole | null): NavigationEntry[] {
  return adminModules.flatMap(_entriesOf).filter(function isVisible(entry) {
    if (entry.capability === undefined) return true;
    return role !== null && allowsCapability(role, entry.capability);
  });
}
