import { useId } from "react";
import { classNames } from "@/shared/lib/classNames";
import type { TextFieldProps } from "@/shared/types";

export function TextField({ label, error, hint, variant = "default", className, ref, ...rest }: TextFieldProps) {
  const fieldId = useId();
  const inputId = `${fieldId}-input`;
  const hintId = `${fieldId}-hint`;
  const errorId = `${fieldId}-error`;
  const describedBy = [error ? errorId : null, hint ? hintId : null].filter(Boolean).join(" ");

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={inputId} className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
        {label}
      </label>
      <input
        id={inputId}
        ref={ref}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy || undefined}
        className={classNames(
          "w-full rounded-lg border transition-colors",
          "focus-visible:ring-2 focus-visible:outline-none",
          "disabled:cursor-not-allowed disabled:opacity-60",
          variant === "code"
            ? "h-14 text-center font-mono text-xl font-medium tracking-[0.4em]"
            : "h-11 px-3.5 text-sm",
          error
            ? "border-rose-500 focus-visible:ring-rose-500/30"
            : "border-zinc-300 bg-white text-zinc-900 placeholder:text-zinc-400 hover:border-zinc-400 focus-visible:border-accent focus-visible:ring-accent/25 dark:border-zinc-700 dark:bg-ink-800 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:hover:border-zinc-600",
          className,
        )}
        {...rest}
      />
      {hint && !error ? (
        <p id={hintId} className="text-xs/relaxed text-zinc-500 dark:text-zinc-400">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={errorId} role="alert" className="text-xs font-medium text-rose-600 dark:text-rose-400">
          {error}
        </p>
      ) : null}
    </div>
  );
}
