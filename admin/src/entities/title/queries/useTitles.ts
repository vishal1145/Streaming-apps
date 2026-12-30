import { useQuery } from "@tanstack/react-query";
import { createCacheKeys } from "@/core/query";
import { fetchTitles } from "../api/titlesApi";

export const TITLE_KEYS = createCacheKeys("titles");

const _LOOK_AGAIN_MS = 5000;

export function useTitles() {
  return useQuery({
    queryKey: TITLE_KEYS.all,
    queryFn: fetchTitles,
    refetchInterval: (query) =>
      query.state.data?.some((title) => title.status === "CONVERTING") ? _LOOK_AGAIN_MS : false,
  });
}
