import { Poster } from "@/shared/components/ui/Poster";
import { isFreeToWatch } from "../lib/filmTexts";
import type { FilmPosterProps } from "../types/film";

export function FilmPoster({ film, sizes }: FilmPosterProps) {
  return (
    <Poster
      title={film.name}
      imageUrl={film.posterUrl}
      label={isFreeToWatch(film) ? "Short" : "Kissa original"}
      focusPercent={film.posterFocusPercent}
      sizes={sizes}
    />
  );
}
