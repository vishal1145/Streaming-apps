import { formatDate } from "@/shared/lib/formatTimeAgo";
import type { AuditDay, AuditEntry } from "../types/auditEntry";

const _MS_PER_DAY = 86_400_000;

function _dayName(isoDate: string, now: number): string {
  const day = formatDate(isoDate);
  if (day === formatDate(new Date(now).toISOString())) return "Today";
  if (day === formatDate(new Date(now - _MS_PER_DAY).toISOString())) return "Yesterday";
  return day;
}

export function groupByDay(entries: readonly AuditEntry[], now: number = Date.now()): AuditDay[] {
  const names = [...new Set(entries.map((entry) => _dayName(entry.at, now)))];
  return names.map((name) => ({ name, entries: entries.filter((entry) => _dayName(entry.at, now) === name) }));
}
