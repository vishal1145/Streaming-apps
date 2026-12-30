import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render } from "@testing-library/react";
import type { ReactNode } from "react";
import { forgetViewer, rememberViewer, SessionEndSync } from "@/core/auth";
import type { Viewer } from "@/core/auth";

export const TEST_VIEWER: Viewer = {
  id: "viewer-1",
  email: "viewer@example.com",
  displayName: "Chandan Kumar",
  role: "VIEWER",
};

function _renderWith(queryClient: QueryClient, screenUnderTest: ReactNode): QueryClient {
  render(
    <QueryClientProvider client={queryClient}>
      <SessionEndSync />
      {screenUnderTest}
    </QueryClientProvider>,
  );
  return queryClient;
}

export function createTestQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: { queries: { retry: false, staleTime: Infinity }, mutations: { retry: false } },
  });
}

export function renderWhileChecking(screenUnderTest: ReactNode): QueryClient {
  return _renderWith(createTestQueryClient(), screenUnderTest);
}

export function renderAsGuest(screenUnderTest: ReactNode): QueryClient {
  const queryClient = createTestQueryClient();
  forgetViewer(queryClient);
  return _renderWith(queryClient, screenUnderTest);
}

export function renderAsViewer(screenUnderTest: ReactNode): QueryClient {
  const queryClient = createTestQueryClient();
  rememberViewer(queryClient, TEST_VIEWER);
  return _renderWith(queryClient, screenUnderTest);
}
