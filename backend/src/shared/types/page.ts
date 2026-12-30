export type PageRequest = Readonly<{ page: number; pageSize: number }>;

export type PageWindow = Readonly<{ skip: number; take: number }>;

export type Page<Item> = Readonly<{
  items: Item[];
  number: number;
  totalPages: number;
}>;
