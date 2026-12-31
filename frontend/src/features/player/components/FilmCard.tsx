"use client";

import { categoryText, lengthText } from "@/features/catalog";
import { percentWatched, timeLeftText } from "@/features/library";
import { PlayMark } from "@/shared/components/ui/PlayMark";
import { ProgressLine } from "@/shared/components/ui/ProgressLine";
import { Still } from "@/shared/components/ui/Still";
import { usePlayFilm } from "../hooks/usePlayFilm";
import { usePrepareOnPoint } from "../hooks/usePrepareOnPoint";
import type { FilmCardProps } from "../types/cards";

export function FilmCard({ film, place }: FilmCardProps) {
  const playFilm = usePlayFilm();
  const prepareOnPoint = usePrepareOnPoint();

  return (
    <button
      type="button"
      {...prepareOnPoint(film)}
      onClick={() => playFilm(film)}
      className="group/card drift-on-hover flex min-w-0 cursor-pointer flex-col gap-2 rounded-xl p-1.5 text-left transition-colors hover:bg-tile focus-visible:bg-tile focus-visible:outline-2 focus-visible:outline-accent sm:p-2.5"
    >
      <span className="relative block">
        <Still imageUrl={film.backdropUrl} />
        <PlayMark className="absolute right-2 bottom-2 translate-y-1.5 opacity-0 transition group-hover/card:translate-y-0 group-hover/card:opacity-100 group-focus-visible/card:translate-y-0 group-focus-visible/card:opacity-100" />
      </span>
      {place ? <ProgressLine percent={percentWatched(place)} /> : null}
      <b className="truncate leading-tight">{film.name}</b>
      <span className="truncate text-soft">
        {place ? timeLeftText(place) : `${categoryText(film)} · ${lengthText(film)}`}
      </span>
    </button>
  );
}
