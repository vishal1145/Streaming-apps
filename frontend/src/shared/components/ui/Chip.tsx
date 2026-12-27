import { classNames } from "@/shared/lib/classNames";
import type { ChipProps } from "@/shared/types";

export function Chip({ label, isPressed, onPress }: ChipProps) {
  return (
    <button
      type="button"
      aria-pressed={isPressed}
      onClick={onPress}
      className={classNames(
        "h-8 cursor-pointer rounded-full px-3.5 text-sm font-semibold whitespace-nowrap transition-colors",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
        isPressed ? "bg-strong text-inverse" : "bg-tile text-strong hover:bg-raised",
      )}
    >
      {label}
    </button>
  );
}
