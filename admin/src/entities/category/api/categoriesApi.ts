import { api } from "@/core/http";
import type { Category } from "../types/category";

export function fetchCategories(): Promise<readonly Category[]> {
  return api.get("/admin/categories");
}

export function saveCategories(categories: readonly Category[]): Promise<void> {
  return api.put("/admin/categories", { body: { categories: categories.map(({ id, name }) => ({ id, name })) } });
}
