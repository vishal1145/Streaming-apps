import { api } from "@/core/http";
import type { Admin, AdminInvite, RoleChange } from "../types/admin";

export function fetchAdmins(): Promise<readonly Admin[]> {
  return api.get("/admin/admins");
}

export function inviteAdmin(invite: AdminInvite): Promise<void> {
  return api.post("/admin/admins", { body: invite });
}

export function changeRole({ adminId, role }: RoleChange): Promise<void> {
  return api.patch("/admin/admins/{adminId}", { path: { adminId }, body: { role } });
}

export function removeAdmin(adminId: string): Promise<void> {
  return api.delete("/admin/admins/{adminId}", { path: { adminId } });
}
