import { accessDenied } from "@/core/error-handling";
import { readSettings } from "@/features/settings";
import * as historyRepository from "./historyRepository";

export async function listPlaces(userId: string) {
  const places = await historyRepository.findPlaces(userId);
  return places.map(({ video, ...place }) => ({ ...place, ...video }));
}

export async function likeTitle(userId: string, titleId: string): Promise<void> {
  const { allowsLikes } = await readSettings();
  if (!allowsLikes) throw accessDenied();
  await historyRepository.addLike(userId, titleId);
}

export {
  addToList,
  findLikedTitleIds as listLikedTitles,
  findListedTitleIds as listSavedTitles,
  forgetPlace,
  removeFromList,
  removeLike,
} from "./historyRepository";
