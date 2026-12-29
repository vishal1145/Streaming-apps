"use client";

import { useSearchParams } from "next/navigation";
import { searchFilms, useFilms } from "@/features/catalog";
import { FilmCard } from "@/features/player";
import { QueryStateView } from "@/shared/components/feedback/QueryStateView";

export function SearchResults() {
  const searchText = useSearchParams().get("q") ?? "";
  const filmsQuery = useFilms();

  return (
    <QueryStateView query={filmsQuery}>
      {(films) => {
        const found = searchFilms(films, searchText);
        return (
          <>
            <h1 className="mb-3 text-2xl font-extrabold tracking-tight">Results for “{searchText.trim()}”</h1>
            {found.length === 0 ? (
              <p className="text-lg text-soft">No film matches that. Try a shorter word.</p>
            ) : (
              <div className="card-grid">
                {found.map((film) => (
                  <FilmCard key={film.id} film={film} />
                ))}
              </div>
            )}
          </>
        );
      }}
    </QueryStateView>
  );
}
