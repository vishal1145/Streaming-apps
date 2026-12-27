import { useState } from "react";
import type { SortOrder } from "@/shared/types";

export function useSortOrder(initialOrder: SortOrder) {
  const [sortOrder, setSortOrder] = useState<SortOrder>(initialOrder);

  function sortBy(key: string) {
    setSortOrder((current) => {
      if (current.sortBy !== key) return { sortBy: key, direction: "asc" };
      return { sortBy: key, direction: current.direction === "asc" ? "desc" : "asc" };
    });
  }

  return { sortOrder, sortBy };
}
