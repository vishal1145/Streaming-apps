import { classNames } from "@/shared/lib/classNames";
import type { ButtonProps, ButtonSize, ButtonTone } from "@/shared/types";

const _CLASS_BY_TONE: Record<ButtonTone, string> = {
  solid: "bg-strong text-inverse hover:scale-[1.03] focus-visible:outline-strong",
  accent: "bg-accent text-black hover:bg-accent-strong focus-visible:outline-accent",
  quiet: "bg-tile text-strong hover:bg-raised focus-visible:outline-soft",
  ghost: "text-soft hover:text-strong focus-visible:outline-soft",
  outline: "border border-soft/50 text-strong hover:border-strong focus-visible:outline-soft",
};

const _CLASS_BY_SIZE: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-6 text-sm",
  lg: "h-12 px-8 text-base",
};

export function Button({
  tone = "solid",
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
        "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full font-bold whitespace-nowrap transition duration-200",
        "focus-visible:outline-2 focus-visible:outline-offset-2",
        "disabled:pointer-events-none disabled:opacity-50",
        _CLASS_BY_SIZE[size],
        _CLASS_BY_TONE[tone],
        isFullWidth && "w-full",
        className,
      )}
      disabled={disabled || isBusy}
      aria-busy={isBusy || undefined}
      {...rest}
    >
      {isBusy ? "One moment…" : children}
    </button>
  );
}
