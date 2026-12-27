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
          <tr className="border-b border-line text-xs tracking-wide text-soft uppercase">
            {selection ? (
              <th scope="col" className="w-10 py-3 pr-2">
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
              <tr key={id} className="border-b border-line/60 transition-colors hover:bg-tile/60">
                {selection ? (
                  <td className="py-3 pr-2">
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
                    className={classNames("py-3 pr-4 text-strong", column.isNumeric && "text-right font-mono")}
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
