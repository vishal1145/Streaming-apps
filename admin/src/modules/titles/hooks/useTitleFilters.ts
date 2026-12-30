import { useState } from "react";
import type { Title } from "@/entities/title";
import type { KindFilter, StatusFilter } from "../types/editor";

export function useTitleFilters() {
  const [kind, setKind] = useState<KindFilter>("ALL");
  const [status, setStatus] = useState<StatusFilter>("ALL");
  const [searchText, setSearchText] = useState("");

  function matches(title: Title): boolean {
    const needle = searchText.trim().toLowerCase();
    const hasText = [title.name, title.category ?? "", title.language].some((text) =>
      text.toLowerCase().includes(needle),
    );
    const hasKind = kind === "ALL" || title.kind === kind;
    const hasStatus = status === "ALL" || title.status === status;
    return hasText && hasKind && hasStatus;
  }

  return { kind, setKind, status, setStatus, searchText, setSearchText, matches };
}
