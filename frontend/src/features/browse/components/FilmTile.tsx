"use client";

import { filmNote, FilmPoster, isFreeToWatch, KIND_LABEL } from "@/features/catalog";
import type { FilmProps } from "@/features/catalog";
import { usePlayFilm, usePrepareOnPoint } from "@/features/player";
import { PlayMark } from "@/shared/components/ui/PlayMark";

export function FilmTile({ film }: FilmProps) {
  const playFilm = usePlayFilm();
  const prepareOnPoint = usePrepareOnPoint();

  return (
    <button
      type="button"
      aria-label={`${film.name}, ${KIND_LABEL[film.kind]}`}
      {...prepareOnPoint(film)}
      onClick={() => playFilm(film)}
      className="group/tile shelf-item cursor-pointer rounded-xl p-2 text-left transition-colors hover:bg-tile focus-visible:bg-tile focus-visible:outline-2 focus-visible:outline-accent sm:p-3"
    >
      <span className="relative block rounded-xl shadow-lg">
        <FilmPoster film={film} />
        {isFreeToWatch(film) ? (
          <span className="absolute top-5 right-2 sm:top-2 rounded-md bg-accent px-2 py-0.5 text-[0.6875rem] font-extrabold tracking-wide text-black uppercase">
            No sign-up
          </span>
        ) : null}
        <PlayMark className="absolute right-2 bottom-2 size-12 translate-y-2 opacity-0 transition group-hover/tile:translate-y-0 group-hover/tile:opacity-100 group-focus-visible/tile:translate-y-0 group-focus-visible/tile:opacity-100 max-sm:hidden" />
      </span>
      <b className="mt-2.5 block truncate">{film.name}</b>
      <span className="block truncate text-sm text-soft">{filmNote(film)}</span>
    </button>
  );
}
