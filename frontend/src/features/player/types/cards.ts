import type { FilmProps } from "@/features/catalog";

export type FilmCardProps = FilmProps & Readonly<{ watchedSeconds?: number }>;
