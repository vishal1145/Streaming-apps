import type { TitleStatus } from "./title";

export type TitleStatusTextProps = Readonly<{ status: TitleStatus }>;

export type TitlePickerProps = Readonly<{
  isOpen: boolean;
  heading: string;
  hiddenIds: readonly string[];
  onPick: (titleId: string) => void;
  onClose: () => void;
}>;
