import { Skeleton } from "./Skeleton";

export function AppShellSkeleton() {
  return (
    <div className="app-backdrop flex h-full" aria-busy="true" aria-label="Loading the admin console">
      <aside className="w-16 shrink-0 border-r border-zinc-200 p-3 dark:border-white/7">
        <Skeleton className="mb-6 size-9 rounded-xl" />
        <Skeleton className="mb-2 h-10 rounded-xl" />
        <Skeleton className="mb-2 h-10 rounded-xl" />
      </aside>
      <main className="flex-1 p-6">
        <Skeleton className="mb-6 h-8 w-56" />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <Skeleton className="h-28 rounded-2xl" />
          <Skeleton className="h-28 rounded-2xl" />
          <Skeleton className="h-28 rounded-2xl" />
          <Skeleton className="h-28 rounded-2xl" />
        </div>
      </main>
    </div>
  );
}
