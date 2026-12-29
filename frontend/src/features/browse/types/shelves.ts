import type { Film } from "@/features/catalog";
import type { FilmListProps } from "./props";

export type VisitorShelvesProps = FilmListProps &
  Readonly<{ shorts: readonly Film[]; onChooseLanguage: (language: string) => void }>;
