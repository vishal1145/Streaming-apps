import { classNames } from "@/shared/lib/classNames";
import type { CheckboxProps } from "@/shared/types";

export function Checkbox({
  label,
  isLabelHidden = false,
  isChecked,
  isPartlyChecked = false,
  onToggle,
}: CheckboxProps) {
  function showPartlyChecked(checkbox: HTMLInputElement | null) {
    if (checkbox !== null) checkbox.indeterminate = isPartlyChecked;
  }

  return (
    <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-strong">
      <input
        ref={showPartlyChecked}
        type="checkbox"
        checked={isChecked}
        onChange={(event) => onToggle(event.target.checked)}
        className="size-4 cursor-pointer accent-accent"
      />
      <span className={classNames(isLabelHidden && "sr-only")}>{label}</span>
    </label>
  );
}
