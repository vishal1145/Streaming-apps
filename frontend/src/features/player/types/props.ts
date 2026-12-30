import type { ReactNode, Ref } from "react";
import type { Film, FilmProps } from "@/features/catalog";
import type { Scene, ScreenPlace, SeekFrames } from "./player";

export type VideoPictureProps = FilmProps & Readonly<{ place: ScreenPlace }>;

export type VideoScreenProps = VideoPictureProps &
  Readonly<{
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

export type SeekFrameProps = Readonly<{ seekFrames: SeekFrames; seconds: number; className?: string }>;

export type SeekPeekProps = FilmProps & Readonly<{ seconds: number; share: number; scenes: readonly Scene[] }>;
