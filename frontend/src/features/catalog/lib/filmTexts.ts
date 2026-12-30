import { formatDuration } from "@/shared/lib/formatters";
import type { Film, FilmKind, FilmVideo } from "../types/film";

const _NO_CATEGORY = "Original";
const _SECONDS_PER_MINUTE = 60;

export const KIND_LABEL: Record<FilmKind, string> = { FILM: "Film", SERIES: "Series", SHORT: "Short" };

export function mainVideosOf(film: Film): FilmVideo[] {
  return film.videos.filter((video) => video.kind !== "TRAILER");
}

export function trailerOf(film: Film): FilmVideo | undefined {
  return film.videos.find((video) => video.kind === "TRAILER");
}

export function isFreeToWatch(film: Film): boolean {
  return mainVideosOf(film).every((video) => !video.needsAccount);
}

export function runtimeSeconds(film: Film): number {
  return mainVideosOf(film)[0]?.durationSeconds ?? 0;
}

export function lengthText(film: Film): string {
  if (film.kind === "SERIES") {
    const count = mainVideosOf(film).length;
    return `${count} ${count === 1 ? "episode" : "episodes"}`;
  }
  const length = runtimeSeconds(film);
  if (film.kind === "FILM") return formatDuration(length);
  const minutes = Math.floor(length / _SECONDS_PER_MINUTE);
  const seconds = length % _SECONDS_PER_MINUTE;
  return minutes > 0 ? `${minutes} min ${seconds} sec` : `${seconds} sec`;
}

export function categoryText(film: Film): string {
  return film.category ?? _NO_CATEGORY;
}

export function filmNote(film: Film): string {
  return film.kind === "SHORT"
    ? `${lengthText(film)} · ${categoryText(film)}`
    : `${categoryText(film)} · ${film.language}`;
}
