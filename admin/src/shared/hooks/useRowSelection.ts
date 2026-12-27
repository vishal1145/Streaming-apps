import { useState } from "react";
import type { RowId } from "@/shared/types";

export function useRowSelection<Id extends RowId>() {
  const [selectedIds, setSelectedIds] = useState<ReadonlySet<Id>>(() => new Set<Id>());

  function toggleRows(ids: readonly Id[], isSelected: boolean) {
    setSelectedIds((current) => {
      const next = new Set(current);
      for (const id of ids) {
        if (isSelected) next.add(id);
        else next.delete(id);
      }
      return next;
    });
  }

  function toggleRow(id: Id, isSelected: boolean) {
    toggleRows([id], isSelected);
  }

  function clearSelection() {
    setSelectedIds(new Set<Id>());
  }

  return { selectedIds, selectedCount: selectedIds.size, toggleRow, toggleRows, clearSelection };
}
