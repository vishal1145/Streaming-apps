"use client";

import { useQuery } from "@tanstack/react-query";
import { createCacheKeys } from "@/core/query";
import { fetchFilms } from "../api/catalogApi";

const _FILM_KEYS = createCacheKeys("films");

export function useFilms() {
  return useQuery({ queryKey: _FILM_KEYS.list(), queryFn: fetchFilms });
}
