import type { MeterProps } from "@/shared/types";

const _FULL_PERCENT = 100;

export function Meter({ label, value, max, valueText }: MeterProps) {
  const filledPercent = max > 0 ? Math.min(_FULL_PERCENT, Math.max(0, (value / max) * _FULL_PERCENT)) : 0;

  return (
    <div>
      <div className="flex items-baseline justify-between gap-4 text-sm">
        <span className="text-soft">{label}</span>
        <span className="font-mono text-strong">{valueText}</span>
      </div>
      <div
        role="meter"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={value}
        aria-valuetext={valueText}
        className="ruler relative mt-2 h-3 border-b border-line"
      >
        <span className="absolute inset-y-0 left-0 bg-strong/10" style={{ width: `${filledPercent}%` }} />
        <span className="absolute -top-1 h-5 w-0.5 bg-accent" style={{ left: `${filledPercent}%` }} />
      </div>
    </div>
  );
}
