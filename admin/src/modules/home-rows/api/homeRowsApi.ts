import { api } from "@/core/http";
import type { HomeRow } from "../types/homeRow";

export function fetchHomeRows(): Promise<readonly HomeRow[]> {
  return api.get("/admin/home-rows");
}

export function saveHomeRows(rows: readonly HomeRow[]): Promise<void> {
  return api.put("/admin/home-rows", { body: { rows } });
}
