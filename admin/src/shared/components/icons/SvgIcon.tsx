import { classNames } from "@/shared/lib/classNames";
import type { SvgIconProps } from "@/shared/types";

export function SvgIcon({ className, isFilled = false, children }: SvgIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill={isFilled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={classNames("size-5", className)}
    >
      {children}
    </svg>
  );
}
