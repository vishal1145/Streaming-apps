import type { Film, FilmKind } from "@/features/catalog";

export type VisitorFilter =
  Readonly<{ kind: FilmKind | "ALL"; language: null }> | Readonly<{ kind: "ALL"; language: string }>;

export type ViewerChip = Readonly<{ label: string; matches: (film: Film) => boolean }>;
