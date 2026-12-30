"use client";

import { useFilms } from "@/features/catalog";
import { PageMessage } from "@/shared/components/feedback/PageMessage";
import { QueryStateView } from "@/shared/components/feedback/QueryStateView";
import type { WatchScreenProps } from "../types/props";
import { FilmStage } from "./FilmStage";

export function WatchScreen({ filmSlug }: WatchScreenProps) {
  const filmsQuery = useFilms();

  return (
    <QueryStateView query={filmsQuery}>
      {(films) => {
        const film = films.find((candidate) => candidate.slug === filmSlug);
        if (film === undefined) return <PageMessage text="We could not find that film. It may have been taken down." />;
        return <FilmStage key={film.id} film={film} films={films} />;
      }}
    </QueryStateView>
  );
}
