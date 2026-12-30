import { formatDuration } from "@/shared/lib/formatters";
import type { Place } from "../types/library";

const _FULL_PERCENT = 100;

export function percentWatched({ positionSeconds, durationSeconds }: Place): number {
  return durationSeconds === 0 ? 0 : Math.round((positionSeconds / durationSeconds) * _FULL_PERCENT);
}

export function timeLeftText({ positionSeconds, durationSeconds }: Place): string {
  return `${formatDuration(Math.max(0, durationSeconds - positionSeconds))} left`;
}
