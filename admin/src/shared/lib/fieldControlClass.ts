import { classNames } from "./classNames";

export function fieldControlClass(hasError: boolean, className?: string): string {
  return classNames(
    "w-full rounded-xl border bg-panel px-3.5 text-sm text-strong transition-colors placeholder:text-soft/70",
    "focus-visible:ring-2 focus-visible:outline-none",
    "disabled:cursor-not-allowed disabled:opacity-60",
    hasError
      ? "border-bad focus-visible:ring-bad/30"
      : "border-line hover:border-soft focus-visible:border-accent focus-visible:ring-accent/25",
    className,
  );
}
