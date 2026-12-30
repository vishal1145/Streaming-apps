import type { ReactNode, Ref } from "react";
import type { Film, FilmProps } from "@/features/catalog";
import type { ScreenPlace } from "./player";

export type VideoScreenProps = FilmProps &
  Readonly<{
    place: ScreenPlace;
    tapLabel: string;
    onTap: () => void;
    corner?: ReactNode;
    className?: string;
    ref?: Ref<HTMLDivElement>;
  }>;

export type WatchScreenProps = Readonly<{ filmSlug: string }>;

export type FilmAndQueueProps = FilmProps & Readonly<{ films: readonly Film[] }>;

export type NowWatchingPanelProps = Readonly<{ isOnWatchPage: boolean; onHide: () => void }>;

export type PlayerBarProps = Readonly<{ isPanelOpen: boolean; onTogglePanel: () => void }>;

export type TimePeek = Readonly<{ percent: number; seconds: number }>;
