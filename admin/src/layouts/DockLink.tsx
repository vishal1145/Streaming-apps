import { NavLink } from "react-router";
import { classNames } from "@/shared/lib/classNames";
import type { DockLinkProps } from "./types/props";

const _HOME_PATH = "/";

export function DockLink({ entry, badge }: DockLinkProps) {
  return (
    <NavLink
      to={entry.path}
      end={entry.path === _HOME_PATH}
      aria-label={entry.label}
      className="group/dock dock-icon relative block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      {({ isActive }) => (
        <>
          <span
            className={classNames(
              "grid size-full place-items-center rounded-xl transition-colors",
              isActive
                ? "bg-strong text-inverse"
                : "bg-tile text-soft group-hover/dock:bg-raised group-hover/dock:text-strong",
            )}
          >
            <entry.icon />
          </span>
          {badge ? (
            <span className="absolute -top-1 -right-1 grid h-4.5 min-w-4.5 place-items-center rounded-full bg-accent px-1 text-xs font-extrabold text-ink-950">
              {badge}
            </span>
          ) : null}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-full ml-4 -translate-y-1/2 rounded-lg bg-raised px-3 py-1.5 text-sm font-semibold whitespace-nowrap text-strong opacity-0 shadow-lg transition-opacity group-hover/dock:opacity-100 group-focus-visible/dock:opacity-100"
          >
            {entry.label}
          </span>
        </>
      )}
    </NavLink>
  );
}
