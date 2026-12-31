"use client";

import { useState } from "react";
import { categoryText, FilmRow, KIND_LABEL, searchFilms, useFilms } from "@/features/catalog";
import type { Film } from "@/features/catalog";
import { usePlayFilm, usePrepareOnPoint } from "@/features/player";
import { SearchField } from "@/shared/components/form/SearchField";
import { SEARCH_LABEL } from "../lib/searchLabel";

const _MOST_SUGGESTIONS = 6;

export function VisitorSearch() {
  const [searchText, setSearchText] = useState("");
  const { data: films = [] } = useFilms();
  const playFilm = usePlayFilm();
  const prepareOnPoint = usePrepareOnPoint();
  const suggestions = searchFilms(films, searchText).slice(0, _MOST_SUGGESTIONS);

  function openSuggestion(film: Film | undefined) {
    if (film === undefined) return;
    setSearchText("");
    playFilm(film);
  }

  return (
    <div className="relative flex flex-1">
      <SearchField
        label={SEARCH_LABEL}
        value={searchText}
        onValueChange={setSearchText}
        onEnter={() => openSuggestion(suggestions[0])}
      />
      {searchText.trim().length > 0 ? (
        <div className="absolute inset-x-0 top-13.5 z-50 rounded-2xl bg-raised p-1.5 shadow-2xl">
          {suggestions.length === 0 ? <p className="p-3 text-soft">Nothing matches “{searchText.trim()}”.</p> : null}
          {suggestions.map((film) => (
            <FilmRow
              key={film.id}
              film={film}
              shape="poster"
              note={[KIND_LABEL[film.kind], categoryText(film), film.language].join(" · ")}
              pointHandlers={prepareOnPoint(film)}
              onOpen={() => openSuggestion(film)}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}
