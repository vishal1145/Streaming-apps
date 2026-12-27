import { classNames } from "@/shared/lib/classNames";
import type { IconButtonProps } from "@/shared/types";

export function IconButton({ label, className, children, ...rest }: IconButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={classNames(
        "grid size-10 cursor-pointer place-items-center rounded-full bg-tile text-soft transition-colors",
        "hover:bg-raised hover:text-strong",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
        "disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  );
}
