import { useState } from "react";
import { Avatar } from "@/shared/components/ui/Avatar";
import { ChipGroup } from "@/shared/components/ui/ChipGroup";
import { groupByDay } from "../lib/groupByDay";
import type { AuditDaysProps } from "../types/auditEntry";

const _EVERYONE = "Everyone";
const _TIME = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit" });

export function AuditDays({ entries }: AuditDaysProps) {
  const [adminName, setAdminName] = useState(_EVERYONE);
  const adminNames = [_EVERYONE, ...new Set(entries.map((entry) => entry.adminName))];
  const shown = entries.filter((entry) => adminName === _EVERYONE || entry.adminName === adminName);

  return (
    <div className="max-w-4xl">
      <ChipGroup
        label="Whose changes"
        selected={adminName}
        onSelect={setAdminName}
        options={adminNames.map((name) => ({ value: name, label: name }))}
      />
      {groupByDay(shown).map((day) => (
        <section key={day.name} aria-label={day.name}>
          <h2 className="mt-8 mb-1.5 text-sm font-extrabold tracking-widest text-soft uppercase">{day.name}</h2>
          <ol>
            {day.entries.map((entry) => (
              <li
                key={entry.id}
                className="grid grid-cols-[4rem_minmax(0,1fr)] items-center gap-3 border-t border-line px-2 py-2.5"
              >
                <time dateTime={entry.at} className="font-mono text-sm text-soft">
                  {_TIME.format(new Date(entry.at))}
                </time>
                <span className="flex flex-wrap items-center gap-x-1.5">
                  <Avatar name={entry.adminName} className="size-6 bg-raised text-[0.625rem] text-strong" />
                  <b>{entry.adminName}</b>
                  <span className="text-soft">{entry.action}</span>
                  <span className="font-semibold">{entry.subject}</span>
                </span>
              </li>
            ))}
          </ol>
        </section>
      ))}
    </div>
  );
}
