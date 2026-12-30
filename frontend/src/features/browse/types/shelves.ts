import type { FilmListProps } from "./props";

export type VisitorShelvesProps = FilmListProps & Readonly<{ onChooseLanguage: (language: string) => void }>;
