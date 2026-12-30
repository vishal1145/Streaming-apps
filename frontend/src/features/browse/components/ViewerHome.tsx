"use client";

import { useState } from "react";
import { useHomeRows } from "@/features/catalog";
import { usePlaces } from "@/features/library";
import { FilmCard } from "@/features/player";
import { SectionHeading } from "@/shared/components/layout/SectionHeading";
import { Chip } from "@/shared/components/ui/Chip";
import { Skeleton } from "@/shared/components/ui/Skeleton";
import { FEATURED_KIND, filmsInRow, SHELF_KINDS } from "../lib/homeShelves";
import { EVERYTHING_CHIP, VIEWER_CHIPS } from "../lib/viewerChips";
import type { FilmListProps } from "../types/props";
import { AppFootnote } from "./AppFootnote";
import { FeaturedFilm } from "./FeaturedFilm";
import { FilmCardRow } from "./FilmCardRow";
import { QuickPicks } from "./QuickPicks";

const _RECOMMENDED_COUNT = 5;

export function ViewerHome({ films }: FilmListProps) {
  const { places, lastPlaceIn } = usePlaces();
  const { data: homeRows = [], isPending: areRowsLoading } = useHomeRows();
  const [chip, setChip] = useState(EVERYTHING_CHIP);

  const featuredRow = homeRows.find((row) => row.kind === FEATURED_KIND);
  const featured = (featuredRow && filmsInRow(featuredRow, films)[0]) ?? films[0];
  const unfinished = places.filter((place) => !place.isFinished && place.positionSeconds > 0);
  const recommended = films.filter((film) => film !== featured && lastPlaceIn(film.id) === undefined);

  return (
    <>
      {areRowsLoading ? <Skeleton className="h-75" /> : null}
      {!areRowsLoading && featured ? <FeaturedFilm film={featured} /> : null}
      <div role="group" aria-label="Filter" className="mt-5.5 mb-3.5 flex flex-wrap gap-2">
        {VIEWER_CHIPS.map((choice) => (
          <Chip key={choice.label} label={choice.label} isPressed={choice === chip} onPress={() => setChip(choice)} />
        ))}
      </div>
      <QuickPicks films={films.filter(chip.matches)} />
      {unfinished.length > 0 ? (
        <section aria-label="Continue watching" className="mt-8">
          <SectionHeading title="Continue watching" />
          <div className="card-grid">
            {unfinished.map((place) => {
              const film = films.find((candidate) => candidate.id === place.titleId);
              return film ? <FilmCard key={place.videoId} film={film} place={place} /> : null;
            })}
          </div>
        </section>
      ) : null}
      <FilmCardRow title="Recommended for you" films={recommended.slice(0, _RECOMMENDED_COUNT)} />
      {homeRows
        .filter((row) => SHELF_KINDS.has(row.kind))
        .map((row) => (
          <FilmCardRow key={row.id} title={row.name} films={filmsInRow(row, films)} />
        ))}
      <AppFootnote />
    </>
  );
}
