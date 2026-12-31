"use client";

import type { FilmProps } from "@/features/catalog";
import { usePlayFilm, usePrepareOnPoint } from "@/features/player";
import { PlayIcon } from "@/shared/components/icons/commonIcons";
import { Button } from "@/shared/components/ui/Button";
import { Still } from "@/shared/components/ui/Still";

export function FeaturedFilm({ film }: FilmProps) {
  const playFilm = usePlayFilm();
  const prepareOnPoint = usePrepareOnPoint();

  return (
    <section
      aria-label="Featured"
      className="drift-on-hover grid overflow-hidden rounded-xl bg-tile sm:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]"
    >
      <Still
        imageUrl={film.backdropUrl}
        description={`Artwork of ${film.name}`}
        sizes="(max-width: 640px) 100vw, 640px"
        frame="h-48 sm:h-75"
      />
      <div className="flex flex-col items-start justify-center gap-2.5 p-4 sm:p-7">
        <span className="text-sm text-soft">New this week</span>
        <h1 className="text-2xl/tight font-extrabold tracking-tight sm:text-3xl/tight">{film.name}</h1>
        <p className="text-soft">{film.openingLine}</p>
        <Button type="button" {...prepareOnPoint(film)} onClick={() => playFilm(film)}>
          <PlayIcon />
          Watch now
        </Button>
      </div>
    </section>
  );
}
