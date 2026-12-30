import { env } from "@/core/config";
import { sendMail } from "@/core/mail";
import { recordChange } from "@/features/audit-log";
import { cannotChangeYourself } from "./adminErrors";
import * as adminRepository from "./adminRepository";
import type { AdminRole } from "./types/admin";

const _INVITE_SUBJECT = "You can now open Kissa Studio";

function _refuseOwnAccount(adminId: string, actorId: string): void {
  if (adminId === actorId) throw cannotChangeYourself();
}

export async function listAdmins() {
  const admins = await adminRepository.findAdmins();
  return admins.map(({ id, displayName, email, role, lastSeenAt }) => ({
    id,
    email,
    lastSeenAt,
    name: displayName,
    role: role === "SUPER_ADMIN" ? ("SUPER_ADMIN" as const) : ("ADMIN" as const),
  }));
}

export async function inviteAdmin(email: string, role: AdminRole, actorId: string): Promise<void> {
  const subjectId = await adminRepository.giveAccess(email, email.split("@")[0] ?? email, role);
  await recordChange({ actorId, action: "invited", subjectKind: "admin", subjectId, summary: email });
  await sendMail({
    to: email,
    subject: _INVITE_SUBJECT,
    text: `You have been invited to Kissa Studio. Sign in with this email address at ${env.ADMIN_ORIGIN}. There is no password.`,
  });
}

export async function changeRole(adminId: string, role: AdminRole, actorId: string): Promise<void> {
  _refuseOwnAccount(adminId, actorId);
  const summary = await adminRepository.changeRole(adminId, role);
  await recordChange({ actorId, action: "changed the role of", subjectKind: "admin", subjectId: adminId, summary });
}

export async function removeAdmin(adminId: string, actorId: string): Promise<void> {
  _refuseOwnAccount(adminId, actorId);
  const summary = await adminRepository.removeAccess(adminId);
  await recordChange({ actorId, action: "removed the admin", subjectKind: "admin", subjectId: adminId, summary });
}
