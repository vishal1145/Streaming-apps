"use client";

import { isFreeToWatch, useHomeRows } from "@/features/catalog";
import type { Film } from "@/features/catalog";
import { QueryStateView } from "@/shared/components/feedback/QueryStateView";
import type { VisitorShelvesProps } from "../types/shelves";
import { filmsInRow, SHELF_KINDS } from "../lib/homeShelves";
import { FilmShelf } from "./FilmShelf";
import { LanguageShelf } from "./LanguageShelf";

const _SHELVES_BEFORE_LANGUAGES = 2;

function _noteFor(films: readonly Film[]): string | undefined {
  return films.every(isFreeToWatch) ? "These play without an account" : undefined;
}

export function VisitorShelves({ films, onChooseLanguage }: VisitorShelvesProps) {
  const homeRowsQuery = useHomeRows();

  return (
    <QueryStateView query={homeRowsQuery}>
      {(homeRows) => {
        const shelves = homeRows
          .filter((row) => SHELF_KINDS.has(row.kind))
          .map((row) => {
            const inRow = filmsInRow(row, films);
            return <FilmShelf key={row.id} title={row.name} note={_noteFor(inRow)} films={inRow} />;
          });
        return (
          <>
            {shelves.slice(0, _SHELVES_BEFORE_LANGUAGES)}
            <LanguageShelf films={films} onChoose={onChooseLanguage} />
            {shelves.slice(_SHELVES_BEFORE_LANGUAGES)}
          </>
        );
      }}
    </QueryStateView>
  );
}
