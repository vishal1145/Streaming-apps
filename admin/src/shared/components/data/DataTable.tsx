import { Checkbox } from "@/shared/components/form/Checkbox";
import { classNames } from "@/shared/lib/classNames";
import type { DataTableProps, RowId } from "@/shared/types";
import { ColumnHeader } from "./ColumnHeader";

export function DataTable<Row, Id extends RowId>({
  caption,
  columns,
  rows,
  readRowId,
  sortOrder,
  onSort,
  selection,
}: DataTableProps<Row, Id>) {
  const rowIds = rows.map(readRowId);
  const selectedCount = selection ? rowIds.filter((id) => selection.selectedIds.has(id)).length : 0;
  const isEveryRowSelected = rows.length > 0 && selectedCount === rows.length;

  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-left text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="border-b border-line text-soft">
            {selection ? (
              <th scope="col" className="hidden w-10 p-3 md:table-cell">
                <Checkbox
                  label="Select every row"
                  isLabelHidden
                  isChecked={isEveryRowSelected}
                  isPartlyChecked={selectedCount > 0 && !isEveryRowSelected}
                  onToggle={(isSelected) => selection.toggleRows(rowIds, isSelected)}
                />
              </th>
            ) : null}
            {columns.map((column) => (
              <ColumnHeader
                key={column.key}
                header={column.header}
                columnKey={column.key}
                isNumeric={column.isNumeric ?? false}
                isHiddenOnPhone={column.isHiddenOnPhone ?? false}
                sortOrder={sortOrder}
                onSort={column.isSortable ? onSort : undefined}
              />
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => {
            const id = readRowId(row);
            return (
              <tr key={id} className="table-row-pill transition-colors">
                {selection ? (
                  <td className="hidden p-3 md:table-cell">
                    <Checkbox
                      label="Select this row"
                      isLabelHidden
                      isChecked={selection.selectedIds.has(id)}
                      onToggle={(isSelected) => selection.toggleRow(id, isSelected)}
                    />
                  </td>
                ) : null}
                {columns.map((column) => (
                  <td
                    key={column.key}
                    className={classNames(
                      "p-3 text-strong",
                      column.isNumeric && "text-right font-bold",
                      column.isHiddenOnPhone && "hidden md:table-cell",
                    )}
                  >
                    {column.renderCell(row)}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
