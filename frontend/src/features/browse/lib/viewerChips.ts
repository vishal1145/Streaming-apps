import type { ViewerChip } from "../types/home";

const _NINETY_MINUTES_IN_SECONDS = 5400;

export const EVERYTHING_CHIP: ViewerChip = { label: "All", matches: () => true };

export const VIEWER_CHIPS: readonly ViewerChip[] = [
  EVERYTHING_CHIP,
  { label: "Drama", matches: (film) => film.mood === "Drama" },
  { label: "Family", matches: (film) => film.mood === "Family" },
  { label: "Thriller", matches: (film) => film.mood === "Thriller" || film.mood === "Mystery" },
  { label: "Under 90 min", matches: (film) => film.runtimeSeconds < _NINETY_MINUTES_IN_SECONDS },
];
