import type { ReactNode, Ref } from "react";
import type { Film, FilmProps } from "@/features/catalog";

export type VideoScreenProps = FilmProps &
  Readonly<{
    tapLabel: string;
    onTap: () => void;
    corner?: ReactNode;
    isCompact?: boolean;
    className?: string;
    ref?: Ref<HTMLDivElement>;
  }>;

export type WatchScreenProps = Readonly<{ filmId: string }>;

export type FilmAndQueueProps = FilmProps & Readonly<{ films: readonly Film[] }>;

export type NowWatchingPanelProps = Readonly<{ isOnWatchPage: boolean; onHide: () => void }>;

export type PlayerBarProps = Readonly<{ isPanelOpen: boolean; onTogglePanel: () => void }>;

export type TimePeek = Readonly<{ percent: number; seconds: number }>;

export type VideoPartProps = FilmProps & Readonly<{ isCompact: boolean }>;
