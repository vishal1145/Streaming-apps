import { classNames } from "@/shared/lib/classNames";
import { readInitials } from "@/shared/lib/readInitials";
import type { AvatarProps } from "@/shared/types";

export function Avatar({ name, className }: AvatarProps) {
  return (
    <span
      aria-hidden="true"
      className={classNames(
        "grid size-9 shrink-0 place-items-center rounded-full bg-accent text-xs font-bold text-ink-950",
        className,
      )}
    >
      {readInitials(name)}
    </span>
  );
}
