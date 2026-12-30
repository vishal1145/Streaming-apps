import { database } from "@/core/database";
import type { StoredCategory } from "./types/category";

export async function findCategories() {
  return database.category.findMany({
    orderBy: { position: "asc" },
    include: { _count: { select: { titles: true } } },
  });
}

export async function replaceCategories(categories: readonly StoredCategory[]): Promise<void> {
  const keptIds = categories.map((category) => category.id);
  await database.$transaction([
    database.category.deleteMany({ where: { id: { notIn: keptIds } } }),
    ...categories.map(({ id, ...details }) =>
      database.category.upsert({ where: { id }, create: { id, ...details }, update: details }),
    ),
  ]);
}
