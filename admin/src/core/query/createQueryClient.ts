import { QueryClient } from "@tanstack/react-query";

const _STALE_AFTER_MS = 30_000;
const _QUERY_RETRY_COUNT = 2;

export function createQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: { staleTime: _STALE_AFTER_MS, retry: _QUERY_RETRY_COUNT, refetchOnWindowFocus: false },
      mutations: { retry: 0 },
    },
  });
}
