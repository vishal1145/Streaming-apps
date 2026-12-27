import type { CacheFilters } from "./types/cacheKeys";

export function createCacheKeys<Area extends string>(area: Area) {
  return {
    all: [area] as const,
    list(filters: CacheFilters = {}) {
      return [area, "list", filters] as const;
    },
    detail(id: string) {
      return [area, "detail", id] as const;
    },
  };
}
