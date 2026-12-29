import { classNames } from "@/shared/lib/classNames";
import type { ColumnHeaderProps } from "@/shared/types";

const _ARIA_SORT = { asc: "ascending", desc: "descending" } as const;
const _ARROW = { asc: "↑", desc: "↓" } as const;

export function ColumnHeader({ header, columnKey, isNumeric, isHiddenOnPhone, sortOrder, onSort }: ColumnHeaderProps) {
  const direction = sortOrder?.sortBy === columnKey ? sortOrder.direction : undefined;
  const cellClass = classNames("p-3 font-medium", isNumeric && "text-right", isHiddenOnPhone && "hidden md:table-cell");

  if (onSort === undefined) {
    return (
      <th scope="col" className={cellClass}>
        {header}
      </th>
    );
  }

  return (
    <th scope="col" aria-sort={direction ? _ARIA_SORT[direction] : "none"} className={cellClass}>
      <button
        type="button"
        onClick={() => onSort(columnKey)}
        className="cursor-pointer hover:text-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        {header}
        <span aria-hidden="true" className="ml-1 font-mono">
          {direction ? _ARROW[direction] : ""}
        </span>
      </button>
    </th>
  );
}
