import type { DataOf } from "@/core/http";

export type TodaySummary = DataOf<"/admin/reports/today">;

export type WatchedTitle = DataOf<"/admin/reports/watching-now">[number];

export type RecentChange = DataOf<"/admin/audit-log">[number];
