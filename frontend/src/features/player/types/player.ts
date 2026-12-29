import type { Film } from "@/features/catalog";

export type Quality = "Auto" | "1080p" | "720p" | "480p";

export type StartOptions = Readonly<{ seconds?: number; isTrailer?: boolean; isPaused?: boolean }>;

export type PlayerState = Readonly<{
  film: Film | null;
  isTrailer: boolean;
  hasStarted: boolean;
  isPlaying: boolean;
  seconds: number;
  hasSubtitles: boolean;
  quality: Quality;
  volume: number;
  isStageVisible: boolean;
  isBigScreen: boolean;
  isLightsOff: boolean;
  start: (film: Film, options?: StartOptions) => void;
  stop: () => void;
  togglePlaying: () => void;
  jumpTo: (seconds: number) => void;
  jumpBy: (seconds: number) => void;
  toggleSubtitles: () => void;
  setQuality: (quality: Quality) => void;
  setVolume: (volume: number) => void;
  setStageVisible: (isStageVisible: boolean) => void;
  setBigScreen: (isBigScreen: boolean) => void;
  setLightsOff: (isLightsOff: boolean) => void;
}>;

export type TitleGateState = Readonly<{
  film: Film | null;
  open: (film: Film) => void;
  close: () => void;
}>;
