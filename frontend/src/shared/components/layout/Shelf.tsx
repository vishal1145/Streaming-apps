"use client";

import { useState } from "react";
import { classNames } from "@/shared/lib/classNames";
import type { ShelfProps } from "@/shared/types";
import { SectionHeading } from "./SectionHeading";

export function Shelf({ title, note, canShowAll = false, children }: ShelfProps) {
  const [showsAll, setShowsAll] = useState(false);

  return (
    <section aria-label={title} className="mt-8 first:mt-0">
      <SectionHeading
        title={title}
        note={note}
        action={
          canShowAll ? (
            <button
              type="button"
              aria-expanded={showsAll}
              onClick={() => setShowsAll((wasShowing) => !wasShowing)}
              className="cursor-pointer rounded-md text-sm font-bold text-soft hover:text-strong hover:underline focus-visible:outline-2 focus-visible:outline-accent"
            >
              {showsAll ? "Show less" : "Show all"}
            </button>
          ) : null
        }
      />
      <div className={classNames("-mx-2", showsAll ? "poster-grid" : "poster-shelf")}>{children}</div>
    </section>
  );
}
