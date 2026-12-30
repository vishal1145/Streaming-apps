"use client";

import { QueryClientProvider } from "@tanstack/react-query";
import { SessionEndSync } from "@/core/auth";
import { ErrorBoundary } from "@/core/error-handling";
import { queryClient } from "@/core/query";
import { ThemeSync } from "@/core/theme";
import { ConnectivityBanner } from "@/shared/components/feedback/ConnectivityBanner";
import { PageMessage } from "@/shared/components/feedback/PageMessage";
import { ServerDownOverlay } from "@/shared/components/feedback/ServerDownOverlay";
import { Toaster } from "@/shared/components/feedback/Toaster";
import type { ProvidersProps } from "./types/props";

export function Providers({ children }: ProvidersProps) {
  return (
    <ErrorBoundary name="app" fallback={<PageMessage text="Something went wrong. Please refresh the page." />}>
      <QueryClientProvider client={queryClient}>
        <ThemeSync />
        <SessionEndSync />
        <ConnectivityBanner />
        {children}
        <ServerDownOverlay />
        <Toaster />
      </QueryClientProvider>
    </ErrorBoundary>
  );
}
