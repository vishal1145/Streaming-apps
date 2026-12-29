"use client";

import { usePathname, useRouter } from "next/navigation";
import { useSession } from "@/core/auth";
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
  const { startFilm } = useStartFilm();

  return function playFilm(film: Film) {
    if (!canWatch(film, status)) {
      openGate(film);
      return;
    }
    const isOnWatchPage = pathname.startsWith(APP_ROUTES.watch(""));
    if (status === "guest" && !isOnWatchPage) {
      startFilm(film);
      return;
    }
    if (usePlayer.getState().film?.id === film.id) startFilm(film);
    router.push(APP_ROUTES.watch(film.id));
  };
}
