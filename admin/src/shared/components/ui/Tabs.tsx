import type { KeyboardEvent } from "react";
import { classNames } from "@/shared/lib/classNames";
import { tabId, tabPanelId } from "@/shared/lib/tabIds";
import type { TabsProps } from "@/shared/types";

const _STEP_BY_KEY: Readonly<Record<string, number>> = { ArrowRight: 1, ArrowLeft: -1 };

export function Tabs({ label, tabs, activeId, onSelect }: TabsProps) {
  function selectNeighbour(event: KeyboardEvent<HTMLDivElement>) {
    const step = _STEP_BY_KEY[event.key];
    if (step === undefined) return;
    const activeIndex = tabs.findIndex((tab) => tab.id === activeId);
    const neighbour = tabs[(activeIndex + step + tabs.length) % tabs.length];
    if (neighbour === undefined) return;
    event.preventDefault();
    onSelect(neighbour.id);
    document.getElementById(tabId(neighbour.id))?.focus();
  }

  return (
    <div role="tablist" aria-label={label} onKeyDown={selectNeighbour} className="flex gap-6 border-b border-line">
      {tabs.map((tab) => {
        const isActive = tab.id === activeId;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            id={tabId(tab.id)}
            aria-selected={isActive}
            aria-controls={tabPanelId(tab.id)}
            tabIndex={isActive ? 0 : -1}
            onClick={() => onSelect(tab.id)}
            className={classNames(
              "-mb-px cursor-pointer border-b-2 pb-3 text-sm font-semibold transition-colors",
              "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent",
              isActive ? "border-strong text-strong" : "border-transparent text-soft hover:text-strong",
            )}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
