"use client";

import { useRouter } from "next/navigation";
import type { Film, PointHandlers } from "@/features/catalog";
import { APP_ROUTES } from "@/shared/constants/appRoutes";
import { stopPointing, whenPointedAt } from "../engine/preparedVideos";
import { useStartFilm } from "./useStartFilm";

export function usePrepareOnPoint() {
  const router = useRouter();
  const { prepareFromLastPlace } = useStartFilm();

  return function prepareOnPoint(film: Film): PointHandlers {
    function prepareSoon() {
      whenPointedAt(function prepareFilm() {
        router.prefetch(APP_ROUTES.watch(film.slug));
        prepareFromLastPlace(film);
      });
    }

    return {
      onPointerEnter: prepareSoon,
      onFocus: prepareSoon,
      onPointerLeave: stopPointing,
      onPointerCancel: stopPointing,
      onBlur: stopPointing,
    };
  };
}
