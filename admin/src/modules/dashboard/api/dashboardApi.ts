import { api } from "@/core/http";
import type { RecentChange, TodaySummary, WatchedTitle } from "../types/dashboard";

const _CHANGES_SHOWN = 5;

export function fetchTodaySummary(): Promise<TodaySummary> {
  return api.get("/admin/reports/today");
}

export function fetchWatchingNow(): Promise<readonly WatchedTitle[]> {
  return api.get("/admin/reports/watching-now");
}

export function fetchRecentChanges(): Promise<readonly RecentChange[]> {
  return api.get("/admin/audit-log", { query: { pageSize: _CHANGES_SHOWN } });
}
