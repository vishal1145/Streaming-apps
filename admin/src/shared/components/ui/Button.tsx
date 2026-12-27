import { classNames } from "@/shared/lib/classNames";
import type { ButtonProps, ButtonSize, ButtonTone } from "@/shared/types";

const _CLASS_BY_TONE: Record<ButtonTone, string> = {
  primary: "bg-accent text-ink-950 hover:bg-accent-strong focus-visible:outline-accent",
  neutral:
    "border border-zinc-200 bg-zinc-100 text-zinc-800 hover:border-zinc-300 hover:bg-zinc-200 focus-visible:outline-zinc-400 dark:border-white/10 dark:bg-white/4 dark:text-zinc-200 dark:hover:border-white/20 dark:hover:bg-white/9",
  danger: "bg-rose-600 text-white hover:bg-rose-500 focus-visible:outline-rose-400",
};

const _CLASS_BY_SIZE: Record<ButtonSize, string> = {
  sm: "h-8 gap-1.5 px-3 text-xs",
  md: "h-10 gap-2 px-4 text-sm",
  lg: "h-11 gap-2 px-4 text-sm font-semibold",
};

export function Button({
  tone = "primary",
  size = "md",
  isFullWidth = false,
  isBusy = false,
  className,
  disabled,
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      className={classNames(
        "inline-flex shrink-0 cursor-pointer items-center justify-center rounded-lg font-medium whitespace-nowrap transition-colors duration-200",
        "focus-visible:outline-2 focus-visible:outline-offset-2",
        "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
        _CLASS_BY_SIZE[size],
        _CLASS_BY_TONE[tone],
        isFullWidth && "w-full",
        className,
      )}
      disabled={disabled || isBusy}
      aria-busy={isBusy || undefined}
      {...rest}
    >
      {isBusy ? "Working…" : children}
    </button>
  );
}
