import { PlayIcon } from "@/shared/components/icons/commonIcons";
import { classNames } from "@/shared/lib/classNames";
import type { PlayMarkProps } from "@/shared/types";

export function PlayMark({ className }: PlayMarkProps) {
  return (
    <span
      aria-hidden="true"
      className={classNames(
        "pointer-events-none grid size-11 place-items-center rounded-full bg-accent text-black shadow-lg",
        className,
      )}
    >
      <PlayIcon />
    </span>
  );
}
