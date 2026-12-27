import { classNames } from "@/shared/lib/classNames";
import type { SkeletonProps } from "@/shared/types";

export function Skeleton({ className }: SkeletonProps) {
  return <div className={classNames("shimmer rounded-xl bg-tile", className)} />;
}
