"use client";

import Link from "next/link";
import { categoryText, FilmRow, lengthText, useFilms } from "@/features/catalog";
import { SaveButton } from "@/features/library";
import { CloseIcon, PlayIcon } from "@/shared/components/icons/commonIcons";
import { Button } from "@/shared/components/ui/Button";
import { IconButton } from "@/shared/components/ui/IconButton";
import { Still } from "@/shared/components/ui/Still";
import { APP_ROUTES } from "@/shared/constants/appRoutes";
import { formatClock } from "@/shared/lib/formatters";
import { usePlayFilm } from "../hooks/usePlayFilm";
import { usePrepareOnPoint } from "../hooks/usePrepareOnPoint";
import { filmsAfter } from "../lib/playback";
import { usePlayer } from "../store/usePlayer";
import type { NowWatchingPanelProps } from "../types/props";

const _FILMS_IN_QUEUE = 4;

export function NowWatchingPanel({ isOnWatchPage, onHide }: NowWatchingPanelProps) {
  const film = usePlayer((player) => player.film);
  const seconds = usePlayer((player) => Math.floor(player.seconds));
  const { data: films = [] } = useFilms();
  const playFilm = usePlayFilm();
  const prepareOnPoint = usePrepareOnPoint();
  if (film === null) return null;

  return (
    <div className="flex flex-col gap-3.5">
      <div className="flex items-center justify-between">
        <b>{isOnWatchPage ? "Up next" : "Now watching"}</b>
        <IconButton label="Hide this panel" className="bg-transparent text-soft" onClick={onHide}>
          <CloseIcon />
        </IconButton>
      </div>
      {isOnWatchPage ? (
        <p className="text-soft">The next film starts by itself when this one ends.</p>
      ) : (
        <>
          <Link
            href={APP_ROUTES.watch(film.slug)}
            aria-label="Open the video"
            className="rounded-xl focus-visible:outline-2 focus-visible:outline-accent"
          >
            <Still
              imageUrl={film.backdropUrl}
              description={`Artwork of ${film.name}`}
              sizes="340px"
              frame="aspect-16/10 rounded-xl"
            />
          </Link>
          <div className="flex items-start gap-2.5">
            <div className="flex-1">
              <h2 className="text-2xl/tight font-extrabold tracking-tight">{film.name}</h2>
              <p className="text-soft">{[categoryText(film), lengthText(film), film.language].join(" · ")}</p>
            </div>
            <SaveButton film={film} />
          </div>
          <Button type="button" {...prepareOnPoint(film)} onClick={() => playFilm(film)}>
            <PlayIcon />
            {seconds > 0 ? `Resume from ${formatClock(seconds)}` : "Watch now"}
          </Button>
          <div className="flex flex-col gap-2 rounded-xl bg-tile p-4">
            <b>About</b>
            <p className="text-soft">{film.openingLine}</p>
          </div>
          <b className="mt-1">Up next</b>
        </>
      )}
      <div>
        {filmsAfter(films, film, _FILMS_IN_QUEUE).map((next) => (
          <FilmRow
            key={next.id}
            film={next}
            note={`${categoryText(next)} · ${lengthText(next)}`}
            pointHandlers={prepareOnPoint(next)}
            onOpen={() => playFilm(next)}
          />
        ))}
      </div>
    </div>
  );
}
