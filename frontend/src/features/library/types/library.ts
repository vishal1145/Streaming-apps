import type { DataOf } from "@/core/http";
import type { FilmProps } from "@/features/catalog";

export type Place = DataOf<"/me/places">[number];

export type SavedChange = Readonly<{ titleId: string; isSaved: boolean }>;

export type SaveButtonProps = FilmProps & Readonly<{ isLabelShown?: boolean }>;
