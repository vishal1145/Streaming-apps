import { sampleReply } from "@/shared/lib/sampleReply";
import type { PlaceByFilm, RememberedPlace, SavedChange } from "../types/library";

let _savedIds: readonly string[] = ["salt-road", "deep-blue-school"];
let _places: PlaceByFilm = { "monsoon-express": 3700, "night-market": 3540, "orbit-nine": 1880 };

export function fetchSavedIds(): Promise<readonly string[]> {
  return sampleReply(_savedIds);
}

export function changeSaved({ filmId, isSaved }: SavedChange): Promise<void> {
  const others = _savedIds.filter((savedId) => savedId !== filmId);
  _savedIds = isSaved ? [...others, filmId] : others;
  return sampleReply(undefined);
}

export function fetchPlaces(): Promise<PlaceByFilm> {
  return sampleReply(_places);
}

export function rememberPlace({ filmId, seconds }: RememberedPlace): Promise<PlaceByFilm> {
  _places = { ..._places, [filmId]: seconds };
  return sampleReply(_places);
}
