import { GridIcon, LinesIcon } from "@/shared/components/icons/commonIcons";
import { classNames } from "@/shared/lib/classNames";
import type { ViewSwitchProps } from "../types/props";

const _VIEWS = [
  { value: "wall", label: "Show as a wall", icon: GridIcon },
  { value: "list", label: "Show as a list", icon: LinesIcon },
] as const;

export function ViewSwitch({ view, onChange }: ViewSwitchProps) {
  return (
    <div className="flex rounded-full bg-tile p-0.75">
      {_VIEWS.map((choice) => (
        <button
          key={choice.value}
          type="button"
          aria-label={choice.label}
          aria-pressed={choice.value === view}
          onClick={() => onChange(choice.value)}
          className={classNames(
            "grid h-7.5 w-9 cursor-pointer place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-accent",
            choice.value === view ? "bg-strong text-inverse" : "text-soft",
          )}
        >
          <choice.icon className="size-4.5" />
        </button>
      ))}
    </div>
  );
}
