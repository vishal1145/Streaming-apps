import { useMemo, useState } from "react";
import type { SearchableValue } from "@/shared/types";

export function useListSearch<Row>(
  rows: readonly Row[],
  readSearchableValues: (row: Row) => readonly SearchableValue[],
) {
  const [searchText, setSearchText] = useState("");

  const matchingRows = useMemo(() => {
    const needle = searchText.trim().toLowerCase();
    if (needle.length === 0) return rows;
    return rows.filter((row) =>
      readSearchableValues(row).some((value) =>
        String(value ?? "")
          .toLowerCase()
          .includes(needle),
      ),
    );
  }, [rows, searchText, readSearchableValues]);

  return { searchText, setSearchText, matchingRows };
}
