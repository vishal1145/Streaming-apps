"use client";

import { useRef } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "@/shared/components/icons/commonIcons";
import { IconButton } from "@/shared/components/ui/IconButton";
import type { ShelfProps } from "@/shared/types";

const _SHARE_OF_RAIL_PER_PRESS = 0.85;

export function Shelf({ title, action, children }: ShelfProps) {
  const railRef = useRef<HTMLDivElement>(null);

  function scrollRail(direction: 1 | -1) {
    const rail = railRef.current;
    if (rail === null) return;
    rail.scrollBy({ left: direction * rail.clientWidth * _SHARE_OF_RAIL_PER_PRESS, behavior: "smooth" });
  }

  return (
    <section aria-label={title} className="flex flex-col gap-3">
      <header className="flex items-end justify-between gap-4">
        <h2 className="font-display text-2xl uppercase">{title}</h2>
        <div className="flex items-center gap-2">
          {action}
          <IconButton label={`Scroll ${title} back`} className="max-sm:hidden" onClick={() => scrollRail(-1)}>
            <ChevronLeftIcon />
          </IconButton>
          <IconButton label={`Scroll ${title} on`} className="max-sm:hidden" onClick={() => scrollRail(1)}>
            <ChevronRightIcon />
          </IconButton>
        </div>
      </header>
      <div ref={railRef} className="shelf-rail flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2">
        {children}
      </div>
    </section>
  );
}
