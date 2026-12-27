import { PinIcon } from "@/shared/components/icons/shellIcons";
import { classNames } from "@/shared/lib/classNames";
import { RailLabel } from "./RailLabel";
import type { RailBrandProps } from "./types/props";

export function RailBrand({ isPinned, onTogglePin }: RailBrandProps) {
  return (
    <div className="flex h-16 shrink-0 items-center gap-3 pr-3 pl-3.5">
      <img src="/kissa-app-icon.svg" alt="" className="size-9 shrink-0 rounded-xl" />
      <RailLabel className="flex min-w-0 flex-1 flex-col leading-tight">
        <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Kissa Originals</span>
        <span className="text-[11px] text-zinc-500">Admin console</span>
      </RailLabel>
      <button
        type="button"
        onClick={onTogglePin}
        aria-pressed={isPinned}
        title={isPinned ? "Collapse sidebar" : "Keep sidebar open"}
        className={classNames(
          "hidden size-7 shrink-0 place-items-center rounded-lg opacity-0 transition md:grid",
          "group-[.rail-open]/rail:opacity-100",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
          isPinned
            ? "bg-accent/15 text-accent-strong hover:bg-accent/25"
            : "text-zinc-500 hover:bg-zinc-100 hover:text-zinc-800 dark:hover:bg-white/6 dark:hover:text-zinc-200",
        )}
      >
        <PinIcon className="size-4" />
      </button>
    </div>
  );
}
