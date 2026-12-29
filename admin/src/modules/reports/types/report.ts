import type { RankedShare } from "@/shared/types";

export type ReportRange = "7" | "30" | "90";

export type ReportFigure = Readonly<{ name: string; value: string; changePercent: number }>;

export type WatchingReport = Readonly<{
  figures: readonly ReportFigure[];
  viewsPerDay: readonly number[];
  byCountry: readonly RankedShare[];
  byDevice: readonly RankedShare[];
}>;

export type WatchingReportProps = Readonly<{ report: WatchingReport; range: ReportRange }>;
