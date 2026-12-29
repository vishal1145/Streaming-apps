import type { Film } from "@/features/catalog";

export type FilmListProps = Readonly<{ films: readonly Film[] }>;

export type FilmShelfProps = FilmListProps & Readonly<{ title: string; note?: string }>;

export type LanguageShelfProps = FilmListProps & Readonly<{ onChoose: (language: string) => void }>;
