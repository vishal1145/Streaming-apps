"use client";

import { categoryText, lengthText } from "@/features/catalog";
import { percentWatched, timeLeftText } from "@/features/library";
import { PlayMark } from "@/shared/components/ui/PlayMark";
import { ProgressLine } from "@/shared/components/ui/ProgressLine";
import { Still } from "@/shared/components/ui/Still";
import { classNames } from "@/shared/lib/classNames";
import { shortenText } from "@/shared/lib/formatters";
import { usePlayFilm } from "../hooks/usePlayFilm";
import { usePrepareOnPoint } from "../hooks/usePrepareOnPoint";
import type { FilmCardProps } from "../types/cards";

const _OVERLAY_TITLE_LIMIT = 38;

export function FilmCard({ film, place, frame, isOverlay = false, className }: FilmCardProps) {
  const playFilm = usePlayFilm();
  const prepareOnPoint = usePrepareOnPoint();
  const subtitle = place ? timeLeftText(place) : `${categoryText(film)} · ${lengthText(film)}`;

  if (isOverlay) {
    return (
      <button
        type="button"
        title={film.name}
        {...prepareOnPoint(film)}
        onClick={() => playFilm(film)}
        className={classNames(
          "group/card drift-on-hover relative flex min-w-0 cursor-pointer flex-col justify-end overflow-hidden rounded-xl bg-black p-3 text-left text-white focus-visible:outline-2 focus-visible:outline-accent",
          className,
        )}
      >
        <span className="absolute inset-0">
          <Still imageUrl={film.backdropUrl} frame="size-full" />
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-linear-to-t from-black/90 via-black/35 to-transparent"
          />
        </span>
        <PlayMark className="absolute right-2.5 bottom-2.5 z-10 translate-y-1.5 opacity-0 transition group-hover/card:translate-y-0 group-hover/card:opacity-100 group-focus-visible/card:translate-y-0 group-focus-visible/card:opacity-100" />
        {place ? <ProgressLine percent={percentWatched(place)} className="relative mb-2" /> : null}
        <span className="relative flex min-w-0 flex-col gap-1">
          <b className="line-clamp-2 leading-tight wrap-break-word">{shortenText(film.name, _OVERLAY_TITLE_LIMIT)}</b>
          <span className="truncate pr-12 text-white/75">{subtitle}</span>
        </span>
      </button>
    );
  }

  return (
    <button
      type="button"
      {...prepareOnPoint(film)}
      onClick={() => playFilm(film)}
      className={classNames(
        "group/card drift-on-hover flex min-w-0 cursor-pointer flex-col gap-2 rounded-xl p-1.5 text-left transition-colors hover:bg-tile focus-visible:bg-tile focus-visible:outline-2 focus-visible:outline-accent sm:p-2.5",
        className,
      )}
    >
      <span className="relative block">
        <Still imageUrl={film.backdropUrl} frame={frame} />
        <PlayMark className="absolute right-2 bottom-2 translate-y-1.5 opacity-0 transition group-hover/card:translate-y-0 group-hover/card:opacity-100 group-focus-visible/card:translate-y-0 group-focus-visible/card:opacity-100" />
      </span>
      {place ? <ProgressLine percent={percentWatched(place)} /> : null}
      <span className="mt-auto flex min-w-0 flex-col gap-1">
        <b className="line-clamp-3 leading-tight wrap-break-word">{film.name}</b>
        <span className="truncate text-soft">{subtitle}</span>
      </span>
    </button>
  );
}
