import type { FilmProps } from "@/features/catalog";

export type PlaceByFilm = Readonly<Record<string, number>>;

export type RememberedPlace = Readonly<{ filmId: string; seconds: number }>;

export type SavedChange = Readonly<{ filmId: string; isSaved: boolean }>;

export type SaveButtonProps = FilmProps & Readonly<{ isLabelShown?: boolean }>;
