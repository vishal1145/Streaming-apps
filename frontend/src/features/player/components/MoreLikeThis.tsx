"use client";

import { filmsAfter } from "../lib/playback";
import type { FilmAndQueueProps } from "../types/props";
import { SectionHeading } from "@/shared/components/layout/SectionHeading";
import { FilmCard } from "./FilmCard";

const _FILMS_SHOWN = 5;

export function MoreLikeThis({ film, films }: FilmAndQueueProps) {
  const sameMoodFirst = filmsAfter(films, film, films.length).toSorted(
    (first, second) => Number(second.category === film.category) - Number(first.category === film.category),
  );

  return (
    <section aria-label="More like this" className="mt-8">
      <SectionHeading title="More like this" />
      <div className="card-grid">
        {sameMoodFirst.slice(0, _FILMS_SHOWN).map((similar) => (
          <FilmCard key={similar.id} film={similar} />
        ))}
      </div>
    </section>
  );
}
