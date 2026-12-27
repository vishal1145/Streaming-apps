import { fieldControlClass } from "@/shared/lib/fieldControlClass";
import type { SelectFieldProps } from "@/shared/types";
import { FieldShell } from "./FieldShell";

export function SelectField({ label, error, hint, options, className, ref, ...rest }: SelectFieldProps) {
  return (
    <FieldShell label={label} error={error} hint={hint}>
      {(control) => (
        <select
          ref={ref}
          className={fieldControlClass(Boolean(error), `h-11 ${className ?? ""}`)}
          {...control}
          {...rest}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      )}
    </FieldShell>
  );
}
