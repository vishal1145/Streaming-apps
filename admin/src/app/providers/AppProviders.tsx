import { QueryClientProvider } from "@tanstack/react-query";
import { ErrorBoundary } from "@/core/error-handling";
import { queryClient } from "@/core/query";
import { ThemeSync } from "@/core/theme";
import { AppToaster } from "@/shared/components/feedback/AppToaster";
import { ConnectivityBanner } from "@/shared/components/feedback/ConnectivityBanner";
import { PageMessage } from "@/shared/components/feedback/PageMessage";
import { ServerDownOverlay } from "@/shared/components/feedback/ServerDownOverlay";
import type { AppProvidersProps } from "../types/props";

export function AppProviders({ children }: AppProvidersProps) {
  return (
    <ErrorBoundary
      name="app"
      fallback={<PageMessage tone="error" text="Something went wrong. Please refresh the page." />}
    >
      <QueryClientProvider client={queryClient}>
        <ThemeSync />
        <ConnectivityBanner />
        {children}
        <ServerDownOverlay />
        <AppToaster />
      </QueryClientProvider>
    </ErrorBoundary>
  );
}
