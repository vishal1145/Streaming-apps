import { FieldShell } from "@/shared/components/form/FieldShell";
import { fieldControlClass } from "@/shared/lib/fieldControlClass";
import type { TextFieldProps } from "@/shared/types";

const _CLASS_BY_VARIANT = {
  default: "h-11",
  code: "h-14 text-center font-mono text-xl font-medium tracking-[0.4em]",
};

export function TextField({ label, error, hint, variant = "default", className, ref, ...rest }: TextFieldProps) {
  return (
    <FieldShell label={label} error={error} hint={hint}>
      {(control) => (
        <input
          ref={ref}
          className={fieldControlClass(Boolean(error), `${_CLASS_BY_VARIANT[variant]} ${className ?? ""}`)}
          {...control}
          {...rest}
        />
      )}
    </FieldShell>
  );
}
