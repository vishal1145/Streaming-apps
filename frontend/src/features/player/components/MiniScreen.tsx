"use client";

import { useRouter } from "next/navigation";
import { CloseIcon } from "@/shared/components/icons/commonIcons";
import { APP_ROUTES } from "@/shared/constants/appRoutes";
import { hideMiniScreen } from "../engine/playerControls";
import { activePlace } from "../lib/playback";
import { usePlayer } from "../store/usePlayer";
import { VideoScreen } from "./VideoScreen";

const _CORNER_BUTTON_CLASS =
  "grid h-9 cursor-pointer place-items-center rounded-full bg-black/60 px-3.5 text-sm font-bold focus-visible:outline-2 focus-visible:outline-accent";

export function MiniScreen() {
  const router = useRouter();
  const film = usePlayer((player) => player.film);
  const isWanted = usePlayer((player) => activePlace(player) === "mini");
  if (film === null || !isWanted) return null;
  const watchAddress = APP_ROUTES.watch(film.slug);

  return (
    <section
      aria-label="Mini screen"
      className="mini-screen dimmable absolute right-3 bottom-37 z-20 w-48 overflow-hidden rounded-xl shadow-2xl ring-1 ring-white/15 sm:right-5 sm:bottom-26 sm:w-85"
    >
      <VideoScreen
        film={film}
        place="mini"
        tapLabel="Open the video"
        onTap={() => router.push(watchAddress)}
        className="aspect-video"
        corner={
          <>
            <button
              type="button"
              onClick={() => router.push(watchAddress)}
              className={`${_CORNER_BUTTON_CLASS} max-sm:hidden`}
            >
              Expand
            </button>
            <button
              type="button"
              aria-label="Close the mini screen"
              onClick={hideMiniScreen}
              className={_CORNER_BUTTON_CLASS}
            >
              <CloseIcon className="size-4" />
            </button>
          </>
        }
      />
    </section>
  );
}
