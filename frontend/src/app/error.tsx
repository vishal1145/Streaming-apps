"use client";

import { PageMessage } from "@/shared/components/feedback/PageMessage";
import type { ErrorPageProps } from "./types/props";

export default function ErrorPage({ reset }: ErrorPageProps) {
  return (
    <main className="grid min-h-full place-items-center p-6">
      <PageMessage tone="error" text="This page could not load." onRetry={reset} />
    </main>
  );
}
