import { classNames } from "@/shared/lib/classNames";
import type { SkeletonProps } from "@/shared/types";

export function Skeleton({ className }: SkeletonProps) {
  return <div className={classNames("shimmer rounded-lg bg-zinc-200 dark:bg-white/6", className)} />;
}
