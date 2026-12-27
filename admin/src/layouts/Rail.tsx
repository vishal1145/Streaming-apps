import type { CSSProperties } from "react";
import { classNames } from "@/shared/lib/classNames";
import { RailAccount } from "./RailAccount";
import { RailBrand } from "./RailBrand";
import { RailNavigation } from "./RailNavigation";
import { RAIL_COLLAPSED_PX, RAIL_OPEN_PX } from "./railSizes";
import type { RailProps } from "./types/props";

export function Rail({ rail, entries, user }: RailProps) {
  const railStyle = { "--rail-width": `${rail.isOpen ? RAIL_OPEN_PX : RAIL_COLLAPSED_PX}px` } as CSSProperties;
  const isFloating = rail.isOpen && !rail.isPinned;

  return (
    <aside
      onMouseEnter={() => rail.setIsHovered(true)}
      onMouseLeave={() => rail.setIsHovered(false)}
      style={railStyle}
      className={classNames(
        "group/rail fixed inset-y-0 left-0 z-50 flex w-60 flex-col overflow-hidden md:z-40 md:w-(--rail-width)",
        "border-r border-zinc-200 bg-white dark:border-white/7 dark:bg-ink-900",
        "transition-[width,transform] duration-200 ease-out md:translate-x-0",
        rail.isMobileOpen ? "translate-x-0" : "-translate-x-full",
        (rail.isOpen || rail.isMobileOpen) && "rail-open",
        isFloating && "shadow-2xl",
      )}
    >
      <RailBrand isPinned={rail.isPinned} onTogglePin={rail.togglePin} />
      <div className="mx-4 h-px bg-zinc-100 dark:bg-white/6" />
      <RailNavigation entries={entries} onNavigate={() => rail.setIsMobileOpen(false)} />
      {user ? <RailAccount user={user} /> : null}
    </aside>
  );
}
