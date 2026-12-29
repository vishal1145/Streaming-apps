import type { ReactNode } from "react";
import type { RowId, SortOrder } from "./list";

export type TableColumn<Row> = Readonly<{
  key: string;
  header: string;
  renderCell: (row: Row) => ReactNode;
  isNumeric?: boolean;
  isSortable?: boolean;
  isHiddenOnPhone?: boolean;
}>;

export type TableSelection<Id extends RowId> = Readonly<{
  selectedIds: ReadonlySet<Id>;
  toggleRow: (id: Id, isSelected: boolean) => void;
  toggleRows: (ids: readonly Id[], isSelected: boolean) => void;
}>;

export type DataTableProps<Row, Id extends RowId> = Readonly<{
  caption: string;
  columns: readonly TableColumn<Row>[];
  rows: readonly Row[];
  readRowId: (row: Row) => Id;
  sortOrder?: SortOrder;
  onSort?: (columnKey: string) => void;
  selection?: TableSelection<Id>;
}>;

export type ColumnHeaderProps = Readonly<{
  header: string;
  isHiddenOnPhone: boolean;
  columnKey: string;
  isNumeric: boolean;
  sortOrder?: SortOrder;
  onSort?: (columnKey: string) => void;
}>;

export type PagerProps = Readonly<{ page: number; pageCount: number; onGoToPage: (page: number) => void }>;
