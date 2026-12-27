import { classNames } from "@/shared/lib/classNames";
import type { IconButtonProps } from "@/shared/types";

export function IconButton({ label, className, children, ...rest }: IconButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={classNames(
        "grid size-10 cursor-pointer place-items-center rounded-xl border transition-colors",
        "border-zinc-200 bg-zinc-100 text-zinc-600 hover:bg-zinc-200 hover:text-zinc-900",
        "dark:border-white/8 dark:bg-white/3 dark:text-zinc-400 dark:hover:bg-white/6 dark:hover:text-zinc-200",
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
