import type { Film } from "../types/film";
import { KIND_LABEL } from "./filmTexts";

export function searchFilms(films: readonly Film[], searchText: string): Film[] {
  const needle = searchText.trim().toLowerCase();
  if (needle.length === 0) return [];
  return films.filter((film) =>
    [film.name, film.mood, film.language, KIND_LABEL[film.kind]].some((text) => text.toLowerCase().includes(needle)),
  );
}
