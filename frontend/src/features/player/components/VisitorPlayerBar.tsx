"use client";

import { usePathname } from "next/navigation";
import { categoryText, FilmPoster } from "@/features/catalog";
import { CloseIcon } from "@/shared/components/icons/commonIcons";
import { ButtonLink } from "@/shared/components/ui/ButtonLink";
import { APP_ROUTES } from "@/shared/constants/appRoutes";
import { closePlayer } from "../engine/playerControls";
import { usePlayer } from "../store/usePlayer";
import { PlainControl } from "./PlainControl";
import { PlayButton } from "./PlayButton";
import { SeekBar } from "./SeekBar";

export function VisitorPlayerBar() {
  const film = usePlayer((player) => player.film);
  const isTrailer = usePlayer((player) => player.video?.kind === "TRAILER");
  const pathname = usePathname();
  if (film === null) return null;
  const watchAddress = APP_ROUTES.watch(film.slug);

  return (
    <footer
      aria-label="Player"
      className="dimmable-bar relative z-30 grid min-h-14 grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-2 px-2 max-sm:rounded-xl max-sm:bg-panel sm:min-h-17 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-4.5"
    >
      <div className="flex items-center gap-3">
        <span className="w-8 shrink-0 sm:w-10">
          <FilmPoster film={film} sizes="40px" />
        </span>
        <div className="min-w-0">
          <b className="block truncate">{film.name}</b>
          <span className="block text-sm text-soft">{isTrailer ? "Trailer" : categoryText(film)}</span>
        </div>
      </div>
      <div className="flex items-center gap-3.5">
        <PlayButton />
        <div className="hidden flex-1 lg:block">
          <SeekBar film={film} />
        </div>
      </div>
      <div className="flex items-center justify-end gap-1.5">
        {pathname === watchAddress ? null : (
          <ButtonLink href={watchAddress} tone="quiet" size="sm" className="max-lg:hidden">
            Open the player
          </ButtonLink>
        )}
        <PlainControl label="Stop and close" onClick={closePlayer}>
          <CloseIcon />
        </PlainControl>
      </div>
    </footer>
  );
}
