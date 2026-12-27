import type { ReactNode } from "react";
import type { USER_ROLES } from "../roles";

export type UserRole = (typeof USER_ROLES)[number];

export type AdminRole = Exclude<UserRole, "VIEWER">;

export type Capability =
  | "manageTitles"
  | "manageUploads"
  | "manageCategories"
  | "manageHomeRows"
  | "moderateComments"
  | "manageViewers"
  | "viewReports"
  | "viewJobs"
  | "viewAuditLog"
  | "deleteTitles"
  | "manageAdmins"
  | "manageSettings";

export type CanProps = Readonly<{ capability: Capability; children: ReactNode; fallback?: ReactNode }>;
