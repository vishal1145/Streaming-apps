import { Skeleton } from "@/shared/components/ui/Skeleton";

export function ShellSkeleton() {
  return (
    <div role="status" aria-label="Loading Kissa" className="grid h-dvh grid-rows-[auto_minmax(0,1fr)] gap-2 p-2">
      <Skeleton className="mx-auto h-12 w-full max-w-xl rounded-full" />
      <Skeleton className="h-full rounded-2xl" />
    </div>
  );
}
