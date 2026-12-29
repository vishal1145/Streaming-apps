"use client";

import { useSavedFilms } from "@/features/library";
import { FilmCard } from "@/features/player";

export function MyListScreen() {
  const savedFilms = useSavedFilms();

  if (savedFilms.length === 0) {
    return <p className="text-lg text-soft">Nothing saved yet. Press the plus next to any film and it lands here.</p>;
  }

  return (
    <div className="card-grid">
      {savedFilms.map((film) => (
        <FilmCard key={film.id} film={film} />
      ))}
    </div>
  );
}
