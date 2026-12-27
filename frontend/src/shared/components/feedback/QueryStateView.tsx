"use client";

import type { QueryStateViewProps } from "@/shared/types";
import { PageMessage } from "./PageMessage";

const _FAILED_MESSAGE = "This could not load. Check your connection and try again.";

export function QueryStateView<Data>({ query, loadingView, emptyView, isEmpty, children }: QueryStateViewProps<Data>) {
  if (query.isPending) return <>{loadingView ?? <PageMessage text="Loading…" />}</>;

  if (query.isError) return <PageMessage tone="error" text={_FAILED_MESSAGE} onRetry={() => void query.refetch()} />;

  if (isEmpty?.(query.data)) return <>{emptyView ?? <PageMessage text="Nothing here yet." />}</>;

  return <>{children(query.data)}</>;
}
