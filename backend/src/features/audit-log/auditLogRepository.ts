import { database } from "@/core/database";
import type { PageWindow } from "@/shared/types";
import type { RecordedChange } from "./types/auditLog";

export async function addEntry(change: RecordedChange): Promise<void> {
  await database.adminAuditEntry.create({ data: change });
}

export async function findEntries(window: PageWindow) {
  return Promise.all([
    database.adminAuditEntry.findMany({
      ...window,
      orderBy: { createdAt: "desc" },
      select: { id: true, action: true, summary: true, createdAt: true, actor: { select: { displayName: true } } },
    }),
    database.adminAuditEntry.count(),
  ]);
}
