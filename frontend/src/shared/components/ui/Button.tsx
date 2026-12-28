import { buttonClass } from "@/shared/lib/buttonClass";
import type { ButtonProps } from "@/shared/types";

export function Button({
  tone,
  size,
  isFullWidth,
  isBusy = false,
  className,
  disabled,
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      className={buttonClass({ tone, size, isFullWidth, className })}
      disabled={disabled || isBusy}
      aria-busy={isBusy || undefined}
      {...rest}
    >
      {isBusy ? "One moment…" : children}
    </button>
  );
}
