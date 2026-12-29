import { minutesAgo, sampleReply } from "@/shared/lib/sampleReply";
import type { AuditEntry } from "../types/auditEntry";

const _DAY = 1440;

const _AUDIT_ENTRIES: AuditEntry[] = [
  { id: "1", adminName: "Chandan", action: "published", subject: "Monsoon Express", at: minutesAgo(4) },
  { id: "2", adminName: "Asha Rao", action: "uploaded", subject: "night-market-master.mov", at: minutesAgo(15) },
  {
    id: "3",
    adminName: "Asha Rao",
    action: "hid a comment by",
    subject: "user_9912 on Deep Blue School",
    at: minutesAgo(39),
  },
  { id: "4", adminName: "Vikram Nair", action: "reordered the row", subject: "New this week", at: minutesAgo(48) },
  { id: "5", adminName: "Chandan", action: "blocked", subject: "user_48213", at: minutesAgo(66) },
  { id: "6", adminName: "Asha Rao", action: "uploaded", subject: "chai-break-vertical.mp4", at: minutesAgo(94) },
  { id: "7", adminName: "Chandan", action: "turned on", subject: "the announcement line", at: minutesAgo(_DAY + 30) },
  { id: "8", adminName: "Vikram Nair", action: "edited", subject: "Salt Road", at: minutesAgo(_DAY + 90) },
  { id: "9", adminName: "Chandan", action: "invited", subject: "priya@algofolks.example", at: minutesAgo(_DAY + 200) },
  { id: "10", adminName: "Asha Rao", action: "archived", subject: "Orbit Nine", at: minutesAgo(2 * _DAY + 100) },
];

export function fetchAuditLog(): Promise<AuditEntry[]> {
  return sampleReply(_AUDIT_ENTRIES);
}
