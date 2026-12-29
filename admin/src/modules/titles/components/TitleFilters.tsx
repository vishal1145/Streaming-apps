import type { TitleKind } from "@/entities/title";
import { SearchField } from "@/shared/components/form/SearchField";
import { ChipGroup } from "@/shared/components/ui/ChipGroup";
import { STATUS_OPTIONS } from "../lib/titleOptions";
import type { StatusFilter } from "../types/editor";
import type { TitleFiltersProps } from "../types/props";

export function TitleFilters({ filters, titles }: TitleFiltersProps) {
  function countOf(kind: TitleKind): number {
    return titles.filter((title) => title.kind === kind).length;
  }

  return (
    <>
      <ChipGroup
        label="Kind of title"
        selected={filters.kind}
        onSelect={filters.setKind}
        className="mr-auto"
        options={[
          { value: "ALL", label: "All", count: titles.length },
          { value: "FILM", label: "Films", count: countOf("FILM") },
          { value: "SERIES", label: "Series", count: countOf("SERIES") },
          { value: "SHORT", label: "Shorts", count: countOf("SHORT") },
        ]}
      />
      <select
        aria-label="Status"
        value={filters.status}
        onChange={(event) => filters.setStatus(event.target.value as StatusFilter)}
        className="h-9 rounded-full bg-tile px-3 text-sm font-semibold text-strong focus-visible:outline-2 focus-visible:outline-accent"
      >
        {STATUS_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <SearchField
        label="Filter titles by name"
        placeholder="Filter by name"
        value={filters.searchText}
        onValueChange={filters.setSearchText}
        className="w-full sm:w-56"
      />
    </>
  );
}
