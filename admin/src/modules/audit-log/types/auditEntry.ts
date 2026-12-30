import type { DataOf } from "@/core/http";

export type AuditEntry = DataOf<"/admin/audit-log">[number];

export type AuditDay = Readonly<{ name: string; entries: readonly AuditEntry[] }>;

export type AuditDaysProps = Readonly<{ entries: readonly AuditEntry[] }>;
