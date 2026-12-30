import type { Film, HomeRow } from "@/features/catalog";

export const FEATURED_KIND = "FEATURED";

export const SHELF_KINDS: ReadonlySet<string> = new Set(["HAND_PICKED", "CATEGORY", "TRENDING", "NEWEST"]);

export function filmsInRow(row: HomeRow, films: readonly Film[]): Film[] {
  return row.titleIds.flatMap((titleId) => films.find((film) => film.id === titleId) ?? []);
}
