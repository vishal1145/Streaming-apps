import { QueryClient } from "@tanstack/react-query";

const _STALE_AFTER_MS = 30_000;

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: 1, staleTime: _STALE_AFTER_MS, refetchOnWindowFocus: false },
  },
});
