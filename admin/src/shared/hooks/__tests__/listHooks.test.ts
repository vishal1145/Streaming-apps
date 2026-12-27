import { act, renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { useListSearch } from "../useListSearch";
import { usePaging } from "../usePaging";
import { useRowSelection } from "../useRowSelection";
import { useSortOrder } from "../useSortOrder";

const FILMS = [
  { id: 1, name: "Tea Hill" },
  { id: 2, name: "Paper Kites" },
  { id: 3, name: "Monsoon Express" },
];

function readName(film: (typeof FILMS)[number]) {
  return [film.name];
}

describe("list hooks", () => {
  it("selects, deselects and clears rows", () => {
    const { result } = renderHook(() => useRowSelection<number>());

    act(() => result.current.toggleRows([1, 2], true));
    act(() => result.current.toggleRow(1, false));
    expect([...result.current.selectedIds]).toEqual([2]);

    act(() => result.current.clearSelection());
    expect(result.current.selectedCount).toBe(0);
  });

  it("filters rows by the search text, ignoring case", () => {
    const { result } = renderHook(() => useListSearch(FILMS, readName));

    act(() => result.current.setSearchText("  KITES "));
    expect(result.current.matchingRows).toEqual([FILMS[1]]);
  });

  it("pages rows and never lands past the last page", () => {
    const { result } = renderHook(() => usePaging(FILMS, 2));

    expect(result.current.pageRows).toHaveLength(2);
    act(() => result.current.goToPage(9));
    expect(result.current.page).toBe(1);
    expect(result.current.pageRows).toEqual([FILMS[2]]);
  });

  it("flips the direction when the same column is sorted twice", () => {
    const { result } = renderHook(() => useSortOrder({ sortBy: "name", direction: "asc" }));

    act(() => result.current.sortBy("name"));
    expect(result.current.sortOrder).toEqual({ sortBy: "name", direction: "desc" });
    act(() => result.current.sortBy("id"));
    expect(result.current.sortOrder).toEqual({ sortBy: "id", direction: "asc" });
  });
});
