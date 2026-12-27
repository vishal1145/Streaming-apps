import { QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";
import { ErrorBoundary } from "@/core/error";
import { createQueryClient } from "@/core/query";
import { AppToaster } from "@/shared/components/feedback/AppToaster";
import { PageMessage } from "@/shared/components/feedback/PageMessage";
import type { AppProvidersProps } from "../types/props";

export function AppProviders({ children }: AppProvidersProps) {
  const [queryClient] = useState(createQueryClient);

  return (
    <ErrorBoundary fallback={<PageMessage tone="error" text="Something went wrong. Please refresh the page." />}>
      <QueryClientProvider client={queryClient}>
        {children}
        <AppToaster />
      </QueryClientProvider>
    </ErrorBoundary>
  );
}
