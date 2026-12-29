import { MutationCache, QueryCache, QueryClient } from "@tanstack/react-query";
import { forgetViewer } from "@/core/auth";
import { AppError } from "@/core/error-handling";

const _STALE_AFTER_MS = 60_000;
const _RETRY_COUNT = 1;

export function createQueryClient(): QueryClient {
  function forgetViewerWhenNotSignedIn(error: unknown): void {
    if (error instanceof AppError && error.kind === "authentication") forgetViewer(queryClient);
  }

  const queryClient = new QueryClient({
    queryCache: new QueryCache({ onError: forgetViewerWhenNotSignedIn }),
    mutationCache: new MutationCache({ onError: forgetViewerWhenNotSignedIn }),
    defaultOptions: {
      queries: { staleTime: _STALE_AFTER_MS, retry: _RETRY_COUNT, refetchOnWindowFocus: false },
    },
  });

  return queryClient;
}
