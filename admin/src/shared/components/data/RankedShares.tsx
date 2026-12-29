import type { RankedSharesProps } from "@/shared/types";

const _FULL_PERCENT = 100;

export function RankedShares({ shares }: RankedSharesProps) {
  const highest = Math.max(1, ...shares.map((share) => share.percent));

  return (
    <ul>
      {shares.map((share) => (
        <li key={share.name} className="grid grid-cols-[7rem_minmax(0,1fr)_2.75rem] items-center gap-3 py-1.5">
          <span className="truncate text-strong">{share.name}</span>
          <span
            aria-hidden="true"
            className="h-2 rounded-xs bg-strong"
            style={{ width: `${(share.percent / highest) * _FULL_PERCENT}%` }}
          />
          <span className="text-right font-mono text-sm text-strong">{share.percent}%</span>
        </li>
      ))}
    </ul>
  );
}
