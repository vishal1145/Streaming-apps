import { classNames } from "@/shared/lib/classNames";
import type { ChipProps } from "@/shared/types";

export function Chip({ label, count, isPressed, onPress }: ChipProps) {
  return (
    <button
      type="button"
      aria-pressed={isPressed}
      onClick={onPress}
      className={classNames(
        "h-9 cursor-pointer rounded-full px-4 text-sm font-semibold whitespace-nowrap transition-colors",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
        isPressed ? "bg-strong text-inverse" : "bg-tile text-strong hover:bg-raised",
      )}
    >
      {label}
      {count === undefined ? null : <span className="ml-1.5 font-medium opacity-60">{count}</span>}
    </button>
  );
}
