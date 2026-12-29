import type { SessionStatus } from "@/core/auth";
import { isFreeToWatch } from "@/features/catalog";
import type { Film, Scene } from "@/features/catalog";

const _TRAILER_SECONDS = 112;
const _LINE_EVERY_SECONDS = 8;
const _LINE_STAYS_SECONDS = 5;

export const INTRO_ENDS_AT_SECONDS = 90;

export function canWatch(film: Film, status: SessionStatus): boolean {
  return status === "signedIn" || isFreeToWatch(film);
}

export function totalSeconds(film: Film, isTrailer: boolean): number {
  return isTrailer ? _TRAILER_SECONDS : film.runtimeSeconds;
}

export function sceneAt(film: Film, seconds: number): Scene | undefined {
  return film.scenes.findLast((scene) => seconds >= scene.startsAtSeconds);
}

export function captionAt(film: Film, seconds: number): string | undefined {
  if (seconds % _LINE_EVERY_SECONDS >= _LINE_STAYS_SECONDS) return undefined;
  return film.lines[Math.floor(seconds / _LINE_EVERY_SECONDS) % film.lines.length];
}

export function filmBeside(films: readonly Film[], film: Film, step: -1 | 1): Film | undefined {
  const position = films.findIndex((candidate) => candidate.id === film.id);
  return films.at((position + step) % films.length);
}

export function filmsAfter(films: readonly Film[], film: Film, howMany: number): Film[] {
  const position = films.findIndex((candidate) => candidate.id === film.id);
  return [...films.slice(position + 1), ...films.slice(0, Math.max(0, position))].slice(0, howMany);
}
