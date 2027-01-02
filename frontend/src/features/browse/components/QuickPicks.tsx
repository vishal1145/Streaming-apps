"use client";

import { FilmCard } from "@/features/player";
import type { FilmListProps } from "../types/props";

const _PICKS_SHOWN = 8;

export function QuickPicks({ films }: FilmListProps) {
  if (films.length === 0) return <p className="text-soft">No films in this filter yet.</p>;

  return (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(min(12rem,45%),1fr))] gap-3 sm:gap-4">
      {films.slice(0, _PICKS_SHOWN).map((film) => (
        <FilmCard key={film.id} film={film} isOverlay className="min-h-56 sm:min-h-64" />
      ))}
    </div>
  );
}
