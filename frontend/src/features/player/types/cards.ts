import type { FilmProps } from "@/features/catalog";
import type { Place } from "@/features/library";

export type FilmCardProps = FilmProps &
  Readonly<{ place?: Place; frame?: string; isOverlay?: boolean; className?: string }>;
