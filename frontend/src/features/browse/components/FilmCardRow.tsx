import { FilmCard } from "@/features/player";
import { SectionHeading } from "@/shared/components/layout/SectionHeading";
import type { FilmShelfProps } from "../types/props";

export function FilmCardRow({ title, films }: FilmShelfProps) {
  if (films.length === 0) return null;

  return (
    <section aria-label={title} className="mt-8">
      <SectionHeading title={title} />
      <div className="card-grid">
        {films.map((film) => (
          <FilmCard key={film.id} film={film} />
        ))}
      </div>
    </section>
  );
}
