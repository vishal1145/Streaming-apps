import { recordChange } from "@/features/audit-log";
import * as homeRowRepository from "./homeRowRepository";
import type { HomeRowList } from "./types/homeRow";

export async function listRows(): Promise<HomeRowList> {
  const rows = await homeRowRepository.findRows();
  return rows.map(({ id, name, kind, isVisible, titles }) => ({
    id,
    name,
    kind,
    isVisible,
    titleIds: titles.map(({ titleId }) => titleId),
  }));
}

export async function saveRows(rows: HomeRowList, actorId: string): Promise<void> {
  await homeRowRepository.replaceRows(rows);
  await recordChange({ actorId, action: "changed", subjectKind: "homeRow", summary: "the home rows" });
}
