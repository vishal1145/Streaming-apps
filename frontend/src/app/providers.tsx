"use client";

import { QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";
import { SessionBootstrap } from "@/core/auth";
import { createQueryClient } from "@/core/query";
import { Toaster } from "@/shared/components/feedback/Toaster";
import type { ProvidersProps } from "./types/props";

export function Providers({ children }: ProvidersProps) {
  const [queryClient] = useState(createQueryClient);

  return (
    <QueryClientProvider client={queryClient}>
      <SessionBootstrap />
      {children}
      <Toaster />
    </QueryClientProvider>
  );
}
