import { NavLink } from "react-router";
import { classNames } from "@/shared/lib/classNames";
import { RailLabel } from "./RailLabel";
import type { RailNavigationProps } from "./types/props";

const _HOME_PATH = "/";

export function RailNavigation({ entries, onNavigate }: RailNavigationProps) {
  function hasNestedEntry(path: string): boolean {
    return entries.some((other) => other.path.startsWith(`${path}/`));
  }

  return (
    <nav
      aria-label="Main"
      className="nav-scroll mt-5 flex min-h-0 flex-1 flex-col gap-0.5 overflow-x-hidden overflow-y-auto px-2.5 pb-2"
    >
      {entries.map((entry) => (
        <NavLink
          key={entry.path}
          to={entry.path}
          end={entry.path === _HOME_PATH || hasNestedEntry(entry.path)}
          title={entry.label}
          onClick={onNavigate}
          className={({ isActive }) =>
            classNames(
              "flex h-11 shrink-0 items-center gap-3 rounded-xl px-1 transition-all duration-200 ease-out group-[.rail-open]/rail:px-2.5",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
              isActive
                ? "bg-accent/12 text-accent-strong ring-1 ring-accent/25 ring-inset"
                : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-white/6 dark:hover:text-zinc-100",
            )
          }
        >
          <span className="grid size-9 shrink-0 place-items-center">
            <entry.icon />
          </span>
          <RailLabel className="text-sm font-medium tracking-tight">{entry.label}</RailLabel>
        </NavLink>
      ))}
    </nav>
  );
}
