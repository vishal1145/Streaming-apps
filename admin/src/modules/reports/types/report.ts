import type { DataOf } from "@/core/http";

export type ReportRange = "7" | "30" | "90";

export type WatchingReport = DataOf<"/admin/reports">;

export type WatchingReportProps = Readonly<{ report: WatchingReport; range: ReportRange }>;

export type ChangeProps = Readonly<{ percent: number | null }>;
