import { useQuery } from "@tanstack/react-query";
import { fetchTodaySummary, fetchWatchingNow } from "../api/dashboardApi";

const _SUMMARY_KEY = ["dashboard", "summary"] as const;
const _WATCHING_NOW_KEY = ["dashboard", "watching-now"] as const;
const _LOOK_AGAIN_MS = 5000;

export function useTodaySummary() {
  return useQuery({ queryKey: _SUMMARY_KEY, queryFn: fetchTodaySummary });
}

export function useWatchingNow() {
  return useQuery({ queryKey: _WATCHING_NOW_KEY, queryFn: fetchWatchingNow, refetchInterval: _LOOK_AGAIN_MS });
}
