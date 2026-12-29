import { Shelf } from "@/shared/components/layout/Shelf";
import type { FilmShelfProps } from "../types/props";
import { FilmTile } from "./FilmTile";

const _FITS_WITHOUT_SHOW_ALL = 4;

export function FilmShelf({ title, note, films }: FilmShelfProps) {
  return (
    <Shelf title={title} note={note} canShowAll={films.length > _FITS_WITHOUT_SHOW_ALL}>
      {films.map((film) => (
        <FilmTile key={film.id} film={film} />
      ))}
    </Shelf>
  );
}
