import { classNames } from "@/shared/lib/classNames";
import type { SwitchProps } from "@/shared/types";

export function Switch({ label, description, isOn, onToggle, isDisabled = false }: SwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={isOn}
      disabled={isDisabled}
      onClick={() => onToggle(!isOn)}
      className="flex w-full cursor-pointer items-center justify-between gap-4 rounded-xl py-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-50"
    >
      <span>
        <span className="block text-sm font-semibold text-strong">{label}</span>
        {description ? <span className="block text-xs text-soft">{description}</span> : null}
      </span>
      <span
        aria-hidden="true"
        className={classNames(
          "relative h-6 w-11 shrink-0 rounded-full transition-colors",
          isOn ? "bg-accent" : "bg-raised",
        )}
      >
        <span
          className={classNames(
            "absolute top-0.5 left-0.5 size-5 rounded-full bg-panel transition-transform",
            isOn && "translate-x-5",
          )}
        />
      </span>
    </button>
  );
}
