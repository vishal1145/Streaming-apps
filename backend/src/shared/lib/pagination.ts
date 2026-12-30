import type { Page, PageRequest, PageWindow } from "../types";

export function pageWindow({ page, pageSize }: PageRequest): PageWindow {
  return { skip: (page - 1) * pageSize, take: pageSize };
}

export function buildPage<Item>(items: Item[], totalItems: number, { page, pageSize }: PageRequest): Page<Item> {
  return { items, number: page, totalPages: Math.max(1, Math.ceil(totalItems / pageSize)) };
}
