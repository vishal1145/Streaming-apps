import { api } from "@/core/http";
import type { Film, HomeRow } from "../types/film";

const _MOST_FILMS = 100;

export function fetchFilms(): Promise<readonly Film[]> {
  return api.get("/catalog/titles", { query: { pageSize: _MOST_FILMS } });
}

export function fetchHomeRows(): Promise<readonly HomeRow[]> {
  return api.get("/catalog/home");
}
