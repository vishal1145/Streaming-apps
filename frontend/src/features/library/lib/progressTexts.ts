import type { Film } from "@/features/catalog";
import { formatDuration } from "@/shared/lib/formatters";

const _FULL_PERCENT = 100;
const _COUNTS_AS_FINISHED_SECONDS = 5;

export function hasUnfinishedPlace(film: Film, seconds: number | undefined): seconds is number {
  return seconds !== undefined && seconds > 0 && seconds < film.runtimeSeconds - _COUNTS_AS_FINISHED_SECONDS;
}

export function percentWatched(film: Film, seconds: number): number {
  return Math.round((seconds / film.runtimeSeconds) * _FULL_PERCENT);
}

export function timeLeftText(film: Film, seconds: number): string {
  return `${formatDuration(film.runtimeSeconds - seconds)} left`;
}
