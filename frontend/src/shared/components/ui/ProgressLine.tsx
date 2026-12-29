import { classNames } from "@/shared/lib/classNames";
import type { ProgressLineProps } from "@/shared/types";

export function ProgressLine({ percent, className }: ProgressLineProps) {
  return (
    <span aria-hidden="true" className={classNames("block h-1 overflow-hidden rounded-full bg-raised", className)}>
      <span className="block h-full rounded-full bg-accent" style={{ width: `${percent}%` }} />
    </span>
  );
}
