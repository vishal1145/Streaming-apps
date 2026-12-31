import { Still } from "@/shared/components/ui/Still";
import type { FilmRowProps } from "../types/film";
import { FilmPoster } from "./FilmPoster";

export function FilmRow({ film, note, shape = "still", pointHandlers, onOpen, children }: FilmRowProps) {
  return (
    <button
      type="button"
      {...pointHandlers}
      onClick={onOpen}
      className="flex w-full cursor-pointer items-center gap-3 rounded-lg p-1.5 text-left hover:bg-tile focus-visible:outline-2 focus-visible:outline-accent"
    >
      {shape === "poster" ? (
        <span className="w-10 shrink-0">
          <FilmPoster film={film} sizes="40px" />
        </span>
      ) : (
        <Still imageUrl={film.backdropUrl} sizes="112px" className="w-28 shrink-0 rounded-md" />
      )}
      <span className="min-w-0 flex-1">
        <b className="block truncate leading-tight">{film.name}</b>
        <span className="block truncate text-sm text-soft">{note}</span>
        {children}
      </span>
    </button>
  );
}
