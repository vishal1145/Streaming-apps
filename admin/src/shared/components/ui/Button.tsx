import { classNames } from "@/shared/lib/classNames";
import type { ButtonProps, ButtonSize, ButtonTone } from "@/shared/types";

const _CLASS_BY_TONE: Record<ButtonTone, string> = {
  primary: "bg-accent text-ink-950 hover:bg-accent-strong focus-visible:outline-accent",
  solid: "bg-strong text-inverse hover:opacity-90 focus-visible:outline-strong",
  neutral: "bg-tile text-strong hover:bg-raised focus-visible:outline-soft",
  ghost: "text-soft hover:bg-tile hover:text-strong focus-visible:outline-soft",
  outline: "border border-line text-strong hover:bg-tile focus-visible:outline-soft",
  danger: "bg-bad text-inverse hover:opacity-90 focus-visible:outline-bad",
};

const _CLASS_BY_SIZE: Record<ButtonSize, string> = {
  sm: "h-8 gap-1.5 px-3.5 text-xs",
  md: "h-10 gap-2 px-5 text-sm",
  lg: "h-12 gap-2 px-6 text-sm",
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
        "inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full font-semibold whitespace-nowrap transition duration-200",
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
