import { classNames } from "@/shared/lib/classNames";
import type { ChipGroupProps } from "@/shared/types";
import { Chip } from "./Chip";

export function ChipGroup<Value extends string>({
  label,
  options,
  selected,
  onSelect,
  className,
}: ChipGroupProps<Value>) {
  return (
    <div role="group" aria-label={label} className={classNames("flex flex-wrap gap-2", className)}>
      {options.map((option) => (
        <Chip
          key={option.value}
          label={option.label}
          count={option.count}
          isPressed={option.value === selected}
          onPress={() => onSelect(option.value)}
        />
      ))}
    </div>
  );
}
