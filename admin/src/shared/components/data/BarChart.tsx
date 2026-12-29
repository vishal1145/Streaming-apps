import { classNames } from "@/shared/lib/classNames";
import { formatWhole } from "@/shared/lib/countText";
import type { BarChartProps } from "@/shared/types";

const _FULL_PERCENT = 100;

export function BarChart({ label, values, unit, axisLabels }: BarChartProps) {
  const highest = Math.max(1, ...values);
  const lastIndex = values.length - 1;

  return (
    <figure aria-label={label}>
      <ol className="flex h-36 items-end gap-0.75">
        {values.map((value, position) => (
          <li
            key={position}
            title={`${formatWhole(value)} ${unit}`}
            style={{ height: `${(value / highest) * _FULL_PERCENT}%` }}
            className={classNames(
              "min-h-0.5 flex-1 rounded-t-xs transition-opacity",
              position === lastIndex ? "bg-accent" : "bg-strong opacity-25 hover:opacity-70",
            )}
          >
            <span className="sr-only">{`${formatWhole(value)} ${unit}`}</span>
          </li>
        ))}
      </ol>
      <figcaption className="mt-2 flex justify-between border-t border-line pt-2 text-sm text-soft">
        {axisLabels.map((axisLabel) => (
          <span key={axisLabel}>{axisLabel}</span>
        ))}
      </figcaption>
    </figure>
  );
}
