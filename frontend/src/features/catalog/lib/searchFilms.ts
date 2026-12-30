import type { Film } from "../types/film";
import { categoryText, KIND_LABEL } from "./filmTexts";

export function searchFilms(films: readonly Film[], searchText: string): Film[] {
  const needle = searchText.trim().toLowerCase();
  if (needle.length === 0) return [];
  return films.filter((film) =>
    [film.name, categoryText(film), film.language, KIND_LABEL[film.kind]].some((text) =>
      text.toLowerCase().includes(needle),
    ),
  );
}
