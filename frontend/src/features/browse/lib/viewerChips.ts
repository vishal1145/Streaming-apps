import { runtimeSeconds } from "@/features/catalog";
import type { ViewerChip } from "../types/home";

const _NINETY_MINUTES_IN_SECONDS = 5400;

export const EVERYTHING_CHIP: ViewerChip = { label: "All", matches: () => true };

export const VIEWER_CHIPS: readonly ViewerChip[] = [
  EVERYTHING_CHIP,
  { label: "Drama", matches: (film) => film.category === "Drama" },
  { label: "Family", matches: (film) => film.category === "Family" },
  { label: "Thriller", matches: (film) => film.category === "Thriller" || film.category === "Mystery" },
  { label: "Under 90 min", matches: (film) => runtimeSeconds(film) < _NINETY_MINUTES_IN_SECONDS },
];
