import { formatDuration } from "@/shared/lib/formatters";
import type { Film, FilmKind } from "../types/film";

const _SECONDS_PER_MINUTE = 60;

export const KIND_LABEL: Record<FilmKind, string> = { FILM: "Film", SERIES: "Series", SHORT: "Short" };

export function isFreeToWatch(film: Film): boolean {
  return film.kind === "SHORT";
}

export function lengthText(film: Film): string {
  if (film.kind === "SERIES") return `${film.episodeCount} episodes`;
  if (film.kind === "FILM") return formatDuration(film.runtimeSeconds);
  const minutes = Math.floor(film.runtimeSeconds / _SECONDS_PER_MINUTE);
  const seconds = film.runtimeSeconds % _SECONDS_PER_MINUTE;
  return minutes > 0 ? `${minutes} min ${seconds} sec` : `${seconds} sec`;
}

export function filmNote(film: Film): string {
  return isFreeToWatch(film) ? `${lengthText(film)} · ${film.mood}` : `${film.mood} · ${film.language}`;
}
