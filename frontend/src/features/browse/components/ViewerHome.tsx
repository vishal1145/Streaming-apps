"use client";

import { useState } from "react";
import { hasUnfinishedPlace, usePlaces } from "@/features/library";
import { FilmCard } from "@/features/player";
import { SectionHeading } from "@/shared/components/layout/SectionHeading";
import { Chip } from "@/shared/components/ui/Chip";
import { EVERYTHING_CHIP, VIEWER_CHIPS } from "../lib/viewerChips";
import type { FilmListProps } from "../types/props";
import { AppFootnote } from "./AppFootnote";
import { FeaturedFilm } from "./FeaturedFilm";
import { QuickPicks } from "./QuickPicks";

const _FEATURED_ID = "the-last-lighthouse";
const _RECOMMENDED_COUNT = 5;

export function ViewerHome({ films }: FilmListProps) {
  const { places } = usePlaces();
  const [chip, setChip] = useState(EVERYTHING_CHIP);
  const featured = films.find((film) => film.id === _FEATURED_ID) ?? films[0];
  const unfinished = films.filter((film) => hasUnfinishedPlace(film, places[film.id]));
  const recommended = films.filter((film) => places[film.id] === undefined && film !== featured);

  return (
    <>
      {featured ? <FeaturedFilm film={featured} /> : null}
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
            {unfinished.map((film) => (
              <FilmCard key={film.id} film={film} watchedSeconds={places[film.id]} />
            ))}
          </div>
        </section>
      ) : null}
      <section aria-label="Recommended for you" className="mt-8">
        <SectionHeading title="Recommended for you" />
        <div className="card-grid">
          {recommended.slice(0, _RECOMMENDED_COUNT).map((film) => (
            <FilmCard key={film.id} film={film} />
          ))}
        </div>
      </section>
      <AppFootnote />
    </>
  );
}
