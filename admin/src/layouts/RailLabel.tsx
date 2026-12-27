import { classNames } from "@/shared/lib/classNames";
import type { RailLabelProps } from "./types/props";

export function RailLabel({ className, children }: RailLabelProps) {
  return (
    <span
      className={classNames(
        "-translate-x-1 whitespace-nowrap opacity-0 transition-all duration-200 ease-out",
        "group-[.rail-open]/rail:translate-x-0 group-[.rail-open]/rail:opacity-100",
        className,
      )}
    >
      {children}
    </span>
  );
}
