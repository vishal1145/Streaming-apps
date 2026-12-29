import { Fragment } from "react";
import { DockLink } from "./DockLink";
import type { NavigationProps } from "./types/props";

export function Dock({ entries, badges }: NavigationProps) {
  return (
    <nav aria-label="Main" className="relative z-30 hidden items-center md:flex">
      <div className="flex flex-col gap-1 rounded-3xl bg-panel p-2">
        {entries.map((entry, position) => {
          const startsGroup = position > 0 && entries[position - 1]?.group !== entry.group;
          return (
            <Fragment key={entry.path}>
              {startsGroup ? <hr className="mx-auto my-1 w-3/5 border-line" /> : null}
              <DockLink entry={entry} badge={badges[entry.path]} />
            </Fragment>
          );
        })}
      </div>
    </nav>
  );
}
