import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { fetchReport } from "../api/reportsApi";
import type { ReportRange } from "../types/report";

export function useReport(range: ReportRange) {
  return useQuery({
    queryKey: ["reports", range],
    queryFn: () => fetchReport(range),
    placeholderData: keepPreviousData,
  });
}
