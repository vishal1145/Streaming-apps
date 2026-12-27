import { readErrorMessage } from "@/shared/lib/readErrorMessage";
import type { QueryStateViewProps } from "@/shared/types";
import { PageMessage } from "./PageMessage";

export function QueryStateView<Data>({ query, loadingView, emptyView, isEmpty, children }: QueryStateViewProps<Data>) {
  if (query.isPending) return <>{loadingView ?? <PageMessage text="Loading…" />}</>;

  if (query.isError) {
    return <PageMessage tone="error" text={readErrorMessage(query.error)} onRetry={() => void query.refetch()} />;
  }

  if (isEmpty?.(query.data)) return <>{emptyView ?? <PageMessage text="Nothing to show yet." />}</>;

  return <>{children(query.data)}</>;
}
