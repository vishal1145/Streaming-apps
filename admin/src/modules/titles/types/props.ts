import type { Title } from "@/entities/title";
import type { useTitleFilters } from "../hooks/useTitleFilters";
import type { TitleVideo, TitleView } from "./editor";

export type TitleListProps = Readonly<{ titles: readonly Title[] }>;

export type TitleProps = Readonly<{ title: Title }>;

export type TitleVideosProps = Readonly<{ title: Title; videos: readonly TitleVideo[] }>;

export type VideoProps = Readonly<{ video: TitleVideo }>;

export type VideoGroupProps = Readonly<{
  heading: string;
  addAddress?: string;
  artworkUrl: string | null;
  videos: readonly TitleVideo[];
}>;

export type TitleFiltersProps = Readonly<{ filters: ReturnType<typeof useTitleFilters>; titles: readonly Title[] }>;

export type ViewSwitchProps = Readonly<{ view: TitleView; onChange: (view: TitleView) => void }>;

export type NewTitleDialogProps = Readonly<{ isOpen: boolean; onClose: () => void }>;

export type ArtworkFrameProps = Readonly<{
  title: Title;
  kind: "poster" | "backdrop";
  heading: string;
  hint: string;
}>;
