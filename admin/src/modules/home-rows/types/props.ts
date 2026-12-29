import type { Title } from "@/entities/title";
import type { HomeRow } from "./homeRow";

export type HomeRowProps = Readonly<{
  row: HomeRow;
  titles: readonly Title[];
  onMove: (step: -1 | 1) => void;
  onChange: (row: HomeRow) => void;
  onAddTitle: () => void;
}>;

export type HomeRowTitleProps = Readonly<{
  title: Title;
  isFeatured: boolean;
  onMove: (step: -1 | 1) => void;
  onRemove: () => void;
}>;
