import { create } from "zustand";
import { totalSeconds } from "../lib/playback";
import type { PlayerState } from "../types/player";

const _NOTHING_PLAYING = {
  film: null,
  isTrailer: false,
  hasStarted: false,
  isPlaying: false,
  seconds: 0,
  isBigScreen: false,
  isLightsOff: false,
};

const _STARTING_VOLUME = 70;

export const usePlayer = create<PlayerState>((set, get) => ({
  ..._NOTHING_PLAYING,
  hasSubtitles: true,
  quality: "Auto",
  volume: _STARTING_VOLUME,
  isStageVisible: false,

  start(film, { seconds = 0, isTrailer = false, isPaused = false } = {}) {
    set({ film, seconds, isTrailer, isPlaying: !isPaused, hasStarted: !isPaused });
  },
  stop: () => set(_NOTHING_PLAYING),
  togglePlaying: () => set(({ isPlaying }) => ({ isPlaying: !isPlaying, hasStarted: true })),

  jumpTo(seconds) {
    const { film, isTrailer } = get();
    if (film === null) return;
    set({ seconds: Math.max(0, Math.min(totalSeconds(film, isTrailer) - 1, seconds)) });
  },
  jumpBy: (seconds) => get().jumpTo(get().seconds + seconds),

  toggleSubtitles: () => set(({ hasSubtitles }) => ({ hasSubtitles: !hasSubtitles })),
  setQuality: (quality) => set({ quality }),
  setVolume: (volume) => set({ volume }),
  setStageVisible: (isStageVisible) => set({ isStageVisible }),
  setBigScreen: (isBigScreen) => set({ isBigScreen }),
  setLightsOff: (isLightsOff) => set({ isLightsOff }),
}));
