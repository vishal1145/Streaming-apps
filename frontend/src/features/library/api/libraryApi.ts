import { api } from "@/core/http";
import type { Place, SavedChange } from "../types/library";

export function fetchSavedIds(): Promise<readonly string[]> {
  return api.get("/me/my-list");
}

export function changeSaved({ titleId, isSaved }: SavedChange): Promise<void> {
  const request = { path: { titleId } };
  return isSaved ? api.put("/me/my-list/{titleId}", request) : api.delete("/me/my-list/{titleId}", request);
}

export function fetchPlaces(): Promise<readonly Place[]> {
  return api.get("/me/places");
}
