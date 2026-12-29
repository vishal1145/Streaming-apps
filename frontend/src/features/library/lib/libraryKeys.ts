import { createCacheKeys } from "@/core/query";

const _SAVED_KEYS = createCacheKeys("saved-films");
const _PLACE_KEYS = createCacheKeys("places");

export function savedKeyOf(viewerId: string) {
  return _SAVED_KEYS.detail(viewerId);
}

export function placesKeyOf(viewerId: string) {
  return _PLACE_KEYS.detail(viewerId);
}
