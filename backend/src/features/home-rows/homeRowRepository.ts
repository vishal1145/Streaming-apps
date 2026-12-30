import { database } from "@/core/database";
import type { HomeRowList } from "./types/homeRow";

export async function findRows() {
  return database.homeRow.findMany({
    orderBy: { position: "asc" },
    include: { titles: { orderBy: { position: "asc" }, select: { titleId: true } } },
  });
}

export async function replaceRows(rows: HomeRowList): Promise<void> {
  const keptIds = rows.map((row) => row.id);
  await database.$transaction([
    database.homeRow.deleteMany({ where: { id: { notIn: keptIds } } }),
    ...rows.map(({ id, name, kind, isVisible }, position) => {
      const details = { name, kind, isVisible, position };
      return database.homeRow.upsert({ where: { id }, create: { id, ...details }, update: details });
    }),
    database.homeRowTitle.deleteMany({ where: { homeRowId: { in: keptIds } } }),
    database.homeRowTitle.createMany({
      data: rows.flatMap((row) =>
        [...new Set(row.titleIds)].map((titleId, position) => ({ homeRowId: row.id, titleId, position })),
      ),
    }),
  ]);
}
