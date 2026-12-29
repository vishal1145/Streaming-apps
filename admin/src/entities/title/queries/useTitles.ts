import { useQuery } from "@tanstack/react-query";
import { createCacheKeys } from "@/core/query";
import { fetchTitles } from "../api/titlesApi";

export const TITLE_KEYS = createCacheKeys("titles");

export function useTitles() {
  return useQuery({ queryKey: TITLE_KEYS.all, queryFn: fetchTitles });
}
