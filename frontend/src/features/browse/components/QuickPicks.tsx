"use client";

import { FilmCard, usePrepareOnPoint } from "@/features/player";
import type { FilmListProps } from "../types/props";

const _PICKS_SHOWN = 8;

export function QuickPicks({ films }: FilmListProps) {
  const prepareOnPoint = usePrepareOnPoint();
  if (films.length === 0) return <p className="text-soft">No films in this filter yet.</p>;

  return (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(min(12rem,45%),1fr))] gap-3 sm:gap-4">
      {films.slice(0, _PICKS_SHOWN).map((film) => (
        <button
          key={film.id}
          type="button"
          {...prepareOnPoint(film)}
          onClick={() => playFilm(film)}
          className="flex h-14 min-w-0 cursor-pointer items-center gap-3 overflow-hidden rounded-lg bg-tile pr-2.5 text-left transition-colors hover:bg-raised focus-visible:outline-2 focus-visible:outline-accent"
        >
          <Still imageUrl={film.backdropUrl} sizes="100px" frame="size-14 shrink-0 sm:w-25" />
          <span className="line-clamp-2 leading-tight font-bold">{film.name}</span>
        </button>
      ))}
    </div>
  );
}
