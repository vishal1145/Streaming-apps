export type PageRequest = Readonly<{ page: number; pageSize: number }>;

export type PageWindow = Readonly<{ skip: number; take: number }>;

export type Page<Item> = Readonly<{
  items: readonly Item[];
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
}>;
