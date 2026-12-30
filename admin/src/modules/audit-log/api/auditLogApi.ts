import { api } from "@/core/http";
import type { AuditEntry } from "../types/auditEntry";

const _ENTRIES_SHOWN = 100;

export function fetchAuditLog(): Promise<readonly AuditEntry[]> {
  return api.get("/admin/audit-log", { query: { pageSize: _ENTRIES_SHOWN } });
}
