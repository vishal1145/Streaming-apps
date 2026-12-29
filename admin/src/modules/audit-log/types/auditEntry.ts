export type AuditEntry = Readonly<{ id: string; adminName: string; action: string; subject: string; at: string }>;

export type AuditDay = Readonly<{ name: string; entries: readonly AuditEntry[] }>;

export type AuditDaysProps = Readonly<{ entries: readonly AuditEntry[] }>;
