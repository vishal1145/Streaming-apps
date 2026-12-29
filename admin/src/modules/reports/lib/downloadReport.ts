import type { WatchingReport } from "../types/report";

export function downloadReport(report: WatchingReport, range: string): void {
  const rows = [["Day", "Views"], ...report.viewsPerDay.map((views, day) => [String(day + 1), String(views)])];
  const file = new Blob([rows.map((row) => row.join(",")).join("\n")], { type: "text/csv" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(file);
  link.download = `kissa-views-${range}-days.csv`;
  link.click();
  URL.revokeObjectURL(link.href);
}
