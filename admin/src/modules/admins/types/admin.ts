import type * as zod from "zod";
import type { AdminRole } from "@/core/rbac";
import type { ADMIN_INVITE_SCHEMA } from "../schemas/adminSchemas";

export type Admin = Readonly<{
  id: string;
  name: string;
  email: string;
  role: AdminRole;
  lastSeenAt: string | null;
}>;

export type AdminInvite = zod.infer<typeof ADMIN_INVITE_SCHEMA>;

export type RoleChange = Readonly<{ adminId: string; role: AdminRole }>;
