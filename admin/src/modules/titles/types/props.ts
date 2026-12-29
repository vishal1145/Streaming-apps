import type { ReactNode } from "react";
import type { Title } from "@/entities/title";
import type { useTitleFilters } from "../hooks/useTitleFilters";
import type { TitleMedia, TitleView, TitleVideo } from "./editor";

export type TitleListProps = Readonly<{ titles: readonly Title[] }>;

export type TitleProps = Readonly<{ title: Title }>;

export type TitleMediaProps = Readonly<{ title: Title; media: TitleMedia }>;

export type VideoGroupProps = Readonly<{
  heading: string;
  addLabel?: string;
  artworkUrl: string;
  videos: readonly TitleVideo[];
}>;

export type QualityMarksProps = Readonly<{ video: TitleVideo }>;

export type TitleFiltersProps = Readonly<{ filters: ReturnType<typeof useTitleFilters>; titles: readonly Title[] }>;

export type ViewSwitchProps = Readonly<{ view: TitleView; onChange: (view: TitleView) => void }>;

export type NewTitleDialogProps = Readonly<{ isOpen: boolean; onClose: () => void }>;

export type ArtworkFrameProps = Readonly<{ heading: string; hint: string; children: ReactNode }>;
