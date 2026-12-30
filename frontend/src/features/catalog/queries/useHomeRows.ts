"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchHomeRows } from "../api/catalogApi";

const _HOME_ROWS_KEY = ["home-rows"] as const;

export function useHomeRows() {
  return useQuery({ queryKey: _HOME_ROWS_KEY, queryFn: fetchHomeRows });
}
