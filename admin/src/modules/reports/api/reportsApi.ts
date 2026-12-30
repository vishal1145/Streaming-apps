import { api } from "@/core/http";
import type { ReportRange, WatchingReport } from "../types/report";

export function fetchReport(days: ReportRange): Promise<WatchingReport> {
  return api.get("/admin/reports", { query: { days } });
}
