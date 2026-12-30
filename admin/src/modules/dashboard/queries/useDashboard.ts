import { useQuery } from "@tanstack/react-query";
import { fetchRecentChanges, fetchTodaySummary, fetchWatchingNow } from "../api/dashboardApi";

const _DASHBOARD = "dashboard";
const _LOOK_AGAIN_MS = 10_000;

export function useTodaySummary() {
  return useQuery({ queryKey: [_DASHBOARD, "summary"], queryFn: fetchTodaySummary });
}

export function useWatchingNow() {
  return useQuery({
    queryKey: [_DASHBOARD, "watching-now"],
    queryFn: fetchWatchingNow,
    refetchInterval: _LOOK_AGAIN_MS,
  });
}

export function useRecentChanges() {
  return useQuery({ queryKey: [_DASHBOARD, "recent-changes"], queryFn: fetchRecentChanges });
}
