import { fieldControlClass } from "@/shared/lib/fieldControlClass";
import type { TextAreaFieldProps } from "@/shared/types";
import { FieldShell } from "./FieldShell";

export function TextAreaField({ label, error, hint, className, ref, rows = 4, ...rest }: TextAreaFieldProps) {
  return (
    <FieldShell label={label} error={error} hint={hint}>
      {(control) => (
        <textarea
          ref={ref}
          rows={rows}
          className={fieldControlClass(Boolean(error), `py-3 ${className ?? ""}`)}
          {...control}
          {...rest}
        />
      )}
    </FieldShell>
  );
}
