"use client";

import { lengthText } from "@/features/catalog";
import { percentWatched, timeLeftText } from "@/features/library";
import { PlayMark } from "@/shared/components/ui/PlayMark";
import { ProgressLine } from "@/shared/components/ui/ProgressLine";
import { Still } from "@/shared/components/ui/Still";
import { usePlayFilm } from "../hooks/usePlayFilm";
import type { FilmCardProps } from "../types/cards";

export function FilmCard({ film, watchedSeconds }: FilmCardProps) {
  const playFilm = usePlayFilm();

  return (
    <button
      type="button"
      onClick={() => playFilm(film)}
      className="group/card drift-on-hover flex min-w-0 cursor-pointer flex-col gap-2 rounded-xl p-1.5 text-left transition-colors hover:bg-tile focus-visible:bg-tile focus-visible:outline-2 focus-visible:outline-accent sm:p-2.5"
    >
      <span className="relative block">
        <Still imageUrl={film.artworkUrl} />
        <PlayMark className="absolute right-2 bottom-2 translate-y-1.5 opacity-0 transition group-hover/card:translate-y-0 group-hover/card:opacity-100 group-focus-visible/card:translate-y-0 group-focus-visible/card:opacity-100" />
      </span>
      {watchedSeconds === undefined ? null : <ProgressLine percent={percentWatched(film, watchedSeconds)} />}
      <b className="truncate leading-tight">{film.name}</b>
      <span className="truncate text-soft">
        {watchedSeconds === undefined ? `${film.mood} · ${lengthText(film)}` : timeLeftText(film, watchedSeconds)}
      </span>
    </button>
  );
}
