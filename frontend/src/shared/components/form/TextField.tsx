import { classNames } from "@/shared/lib/classNames";
import type { TextFieldProps } from "@/shared/types";
import { FieldShell } from "./FieldShell";

const _CLASS_BY_VARIANT = {
  default: "h-12 px-4 text-base",
  code: "h-14 text-center font-mono text-2xl tracking-[0.4em]",
};

export function TextField({ label, error, hint, variant = "default", className, ref, ...rest }: TextFieldProps) {
  return (
    <FieldShell label={label} error={error} hint={hint}>
      {(control) => (
        <input
          ref={ref}
          className={classNames(
            "w-full rounded-lg border bg-panel text-strong transition-colors placeholder:text-soft/70",
            "focus-visible:ring-2 focus-visible:outline-none disabled:opacity-60",
            error
              ? "border-bad focus-visible:ring-bad/30"
              : "border-soft/50 hover:border-strong focus-visible:ring-strong/40",
            _CLASS_BY_VARIANT[variant],
            className,
          )}
          {...control}
          {...rest}
        />
      )}
    </FieldShell>
  );
}
