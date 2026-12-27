export type RowId = string | number;

export type SearchableValue = string | number | null | undefined;

export type SortDirection = "asc" | "desc";

export type SortOrder = Readonly<{ sortBy: string; direction: SortDirection }>;
