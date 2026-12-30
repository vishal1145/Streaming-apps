import { Section } from "@/shared/components/layout/Section";
import { Ruler } from "@/shared/components/ui/Ruler";
import { formatWhole } from "@/shared/lib/countText";
import { formatBytes } from "@/shared/lib/formatters";
import type { MonthFigureProps, SummaryProps } from "../types/props";

const _FULL_PERCENT = 100;

function _MonthFigure({ label, figure, note, percent, hint }: MonthFigureProps) {
  return (
    <div className="not-first:mt-8">
      <p className="flex flex-wrap items-baseline gap-3">
        <span className="font-display text-6xl leading-none">{figure}</span>
        <span className="text-soft">{note}</span>
      </p>
      <Ruler label={label} percent={percent} />
      <p className="mt-2.5 text-sm text-soft">{hint}</p>
    </div>
  );
}

export function ThisMonth({ summary }: SummaryProps) {
  const hoursLeft = Math.max(0, summary.plannedWatchHours - summary.watchHours);

  return (
    <Section title="This month">
      <_MonthFigure
        label="Watch hours used"
        figure={formatWhole(summary.watchHours)}
        note={`of ${formatWhole(summary.plannedWatchHours)} watch hours planned`}
        percent={(summary.watchHours / summary.plannedWatchHours) * _FULL_PERCENT}
        hint={`${formatWhole(hoursLeft)} hours left in the plan.`}
      />
      <_MonthFigure
        label="Disk used"
        figure={formatBytes(summary.usedBytes)}
        note={`of ${formatBytes(summary.totalBytes)} disk used`}
        percent={(summary.usedBytes / summary.totalBytes) * _FULL_PERCENT}
        hint="Uploads pause when less than 15% is free."
      />
    </Section>
  );
}
