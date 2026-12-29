import type { RulerProps } from "@/shared/types";

const _FULL_PERCENT = 100;

export function Ruler({ label, percent }: RulerProps) {
  const filled = Math.min(_FULL_PERCENT, Math.max(0, percent));

  return (
    <div
      role="meter"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={_FULL_PERCENT}
      aria-valuenow={filled}
      className="ruler relative mt-3.5 h-6 border-b border-line"
    >
      <span
        style={{ width: `${filled}%` }}
        className="absolute bottom-0 left-0 h-2 border-r-2 border-accent bg-strong transition-[width] duration-500"
      />
    </div>
  );
}
