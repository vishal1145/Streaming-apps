import { QueryClient } from "@tanstack/react-query";

const _STALE_AFTER_MS = 60_000;
const _RETRY_COUNT = 1;

export function createQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: { staleTime: _STALE_AFTER_MS, retry: _RETRY_COUNT, refetchOnWindowFocus: false },
    },
  });
}
