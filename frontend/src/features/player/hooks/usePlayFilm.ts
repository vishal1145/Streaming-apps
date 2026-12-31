"use client";

import { usePathname, useRouter } from "next/navigation";
import { useSession } from "@/core/auth";
import { mainVideosOf } from "@/features/catalog";
import type { Film } from "@/features/catalog";
import { APP_ROUTES } from "@/shared/constants/appRoutes";
import { canWatch } from "../lib/playback";
import { usePlayer } from "../store/usePlayer";
import { useTitleGate } from "../store/useTitleGate";
import { useStartFilm } from "./useStartFilm";

export function usePlayFilm() {
  const router = useRouter();
  const pathname = usePathname();
  const { status } = useSession();
  const openGate = useTitleGate((gate) => gate.open);
  const { startFromLastPlace, prepareFromLastPlace, isReady } = useStartFilm();

  return function playFilm(film: Film) {
    const [firstVideo] = mainVideosOf(film);
    if (firstVideo === undefined || !canWatch(firstVideo, status)) {
      openGate(film);
      return;
    }
    const isOnWatchPage = pathname.startsWith(APP_ROUTES.watch(""));
    if (status === "guest" && !isOnWatchPage) {
      startFromLastPlace(film);
      return;
    }
    const { film: loadedFilm, isPlaying } = usePlayer.getState();
    const isSameFilm = loadedFilm?.id === film.id;
    if (isSameFilm ? !isPlaying : isOnWatchPage && isReady) startFromLastPlace(film);
    else prepareFromLastPlace(film);
    router.push(APP_ROUTES.watch(film.slug));
  };
}
