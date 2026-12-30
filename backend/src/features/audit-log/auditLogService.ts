import { buildPage, pageWindow } from "@/shared/lib";
import type { PageRequest } from "@/shared/types";
import * as auditLogRepository from "./auditLogRepository";
import type { RecordedChange } from "./types/auditLog";

export async function recordChange(change: RecordedChange): Promise<void> {
  await auditLogRepository.addEntry(change);
}

export async function listChanges(request: PageRequest) {
  const [entries, totalItems] = await auditLogRepository.findEntries(pageWindow(request));
  const changes = entries.map(({ id, action, summary, createdAt, actor }) => ({
    id,
    action,
    adminName: actor.displayName,
    subject: summary,
    at: createdAt,
  }));
  return buildPage(changes, totalItems, request);
}
