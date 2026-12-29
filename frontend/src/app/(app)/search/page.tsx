import { Suspense } from "react";
import { SearchResults } from "@/features/browse";
import { PageMessage } from "@/shared/components/feedback/PageMessage";

export default function SearchPage() {
  return (
    <Suspense fallback={<PageMessage text="Loading…" />}>
      <SearchResults />
    </Suspense>
  );
}
