"use client";

import { usePlayFilm, usePrepareOnPoint } from "@/features/player";
import { Still } from "@/shared/components/ui/Still";
import type { FilmListProps } from "../types/props";

const _PICKS_SHOWN = 8;

export function QuickPicks({ films }: FilmListProps) {
  const playFilm = usePlayFilm();
  const prepareOnPoint = usePrepareOnPoint();
  if (films.length === 0) return <p className="text-soft">No films in this filter yet.</p>;

  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-[repeat(auto-fill,minmax(12.5rem,1fr))]">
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
