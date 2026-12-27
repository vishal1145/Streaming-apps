import type { AdminRole, Capability, UserRole } from "./types/access";

const _ADMIN_CAPABILITIES: readonly Capability[] = [
  "manageTitles",
  "manageUploads",
  "manageCategories",
  "manageHomeRows",
  "moderateComments",
  "manageViewers",
  "viewReports",
  "viewJobs",
  "viewAuditLog",
];

const _CAPABILITIES_BY_ROLE: Record<AdminRole, readonly Capability[]> = {
  ADMIN: _ADMIN_CAPABILITIES,
  SUPER_ADMIN: [..._ADMIN_CAPABILITIES, "deleteTitles", "manageAdmins", "manageSettings"],
};

export function grantsAdminAccess(role: UserRole): role is AdminRole {
  return role === "ADMIN" || role === "SUPER_ADMIN";
}

export function allowsCapability(role: UserRole, capability: Capability): boolean {
  return grantsAdminAccess(role) && _CAPABILITIES_BY_ROLE[role].includes(capability);
}
