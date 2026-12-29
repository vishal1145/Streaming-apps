"use client";

import { useFilms } from "@/features/catalog";
import { QueryStateView } from "@/shared/components/feedback/QueryStateView";
import { PageMessage } from "@/shared/components/feedback/PageMessage";
import type { WatchScreenProps } from "../types/props";
import { FilmStage } from "./FilmStage";

export function WatchScreen({ filmId }: WatchScreenProps) {
  const filmsQuery = useFilms();

  return (
    <QueryStateView query={filmsQuery}>
      {(films) => {
        const film = films.find((candidate) => candidate.id === filmId);
        if (film === undefined) return <PageMessage text="We could not find that film. It may have been taken down." />;
        return <FilmStage key={film.id} film={film} films={films} />;
      }}
    </QueryStateView>
  );
}
