import { database } from "@/core/database";
import type { AdminRole } from "./types/admin";

const _ADMIN_ROLES: AdminRole[] = ["ADMIN", "SUPER_ADMIN"];
const _NAME = { displayName: true } as const;

export async function findAdmins() {
  return database.user.findMany({ where: { role: { in: _ADMIN_ROLES } }, orderBy: { createdAt: "asc" } });
}

export async function giveAccess(email: string, displayName: string, role: AdminRole): Promise<string> {
  const { id } = await database.user.upsert({
    where: { email },
    create: { email, displayName, role },
    update: { role },
    select: { id: true },
  });
  return id;
}

export async function changeRole(adminId: string, role: AdminRole): Promise<string> {
  const { displayName } = await database.user.update({
    where: { id: adminId, role: { in: _ADMIN_ROLES } },
    data: { role },
    select: _NAME,
  });
  return displayName;
}

export async function removeAccess(adminId: string): Promise<string> {
  const { displayName } = await database.user.update({
    where: { id: adminId, role: { in: _ADMIN_ROLES } },
    data: { role: "VIEWER", sessions: { deleteMany: {} } },
    select: _NAME,
  });
  return displayName;
}
