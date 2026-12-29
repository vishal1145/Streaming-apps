import { classNames } from "@/shared/lib/classNames";
import type { GlyphIconProps } from "@/shared/types";

export function GlyphIcon({ className, path }: GlyphIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      fillRule="evenodd"
      aria-hidden="true"
      className={classNames("size-5.5", className)}
    >
      <path d={path} />
    </svg>
  );
}
