import { useQuery } from "@tanstack/react-query";
import { createCacheKeys } from "@/core/query";
import { fetchCategories } from "../api/categoriesApi";

export const CATEGORY_KEYS = createCacheKeys("categories");

export function useCategories() {
  return useQuery({ queryKey: CATEGORY_KEYS.all, queryFn: fetchCategories });
}
