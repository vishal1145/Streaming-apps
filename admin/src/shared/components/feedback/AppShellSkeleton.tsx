import { Skeleton } from "./Skeleton";

export function AppShellSkeleton() {
  return (
    <div
      className="app-backdrop grid h-full grid-rows-[3rem_minmax(0,1fr)] gap-2 p-2 md:grid-cols-[4.5rem_minmax(0,1fr)]"
      aria-busy="true"
      aria-label="Loading Kissa Studio"
    >
      <Skeleton className="mx-auto h-11 w-full max-w-lg rounded-full md:col-span-2" />
      <Skeleton className="hidden rounded-3xl md:block" />
      <Skeleton className="rounded-2xl" />
    </div>
  );
}
