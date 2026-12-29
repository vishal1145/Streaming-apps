import { minutesAgo, sampleReply } from "@/shared/lib/sampleReply";
import type { Admin, AdminInvite, RoleChange } from "../types/admin";

let _admins: Admin[] = [
  { id: "1", name: "Chandan", email: "chandan@algofolks.example", role: "SUPER_ADMIN", lastSeenAt: minutesAgo(0) },
  { id: "2", name: "Asha Rao", email: "asha@algofolks.example", role: "ADMIN", lastSeenAt: minutesAgo(60) },
  { id: "3", name: "Vikram Nair", email: "vikram@algofolks.example", role: "ADMIN", lastSeenAt: minutesAgo(1500) },
  { id: "4", name: "Priya Desai", email: "priya@algofolks.example", role: "ADMIN", lastSeenAt: null },
];

export function fetchAdmins(): Promise<Admin[]> {
  return sampleReply(_admins);
}

export function inviteAdmin({ email, role }: AdminInvite): Promise<void> {
  const invited = { id: crypto.randomUUID(), name: email.split("@")[0] ?? email, email, role, lastSeenAt: null };
  _admins = [..._admins, invited];
  return sampleReply(undefined);
}

export function changeRole({ adminId, role }: RoleChange): Promise<void> {
  _admins = _admins.map((admin) => (admin.id === adminId ? { ...admin, role } : admin));
  return sampleReply(undefined);
}

export function removeAdmin(adminId: string): Promise<void> {
  _admins = _admins.filter((admin) => admin.id !== adminId);
  return sampleReply(undefined);
}
