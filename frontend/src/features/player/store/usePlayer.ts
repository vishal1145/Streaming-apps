import { create } from "zustand";
import type { PlayerState } from "../types/player";

const _STARTING_VOLUME = 100;

export const AUTOMATIC_LEVEL = -1;

export const NOTHING_LOADED = {
  film: null,
  video: null,
  watchSessionId: null,
  scenes: [],
  seekFrames: null,
  aimSeconds: null,
  heldSeconds: null,
  hasStarted: false,
  isPlaying: false,
  isWaiting: false,
  hasEnded: false,
  hasPicture: false,
  problem: null,
  seconds: 0,
  durationSeconds: 0,
  qualities: [],
  playingLevel: AUTOMATIC_LEVEL,
} satisfies Partial<PlayerState>;

export const usePlayer = create<PlayerState>(() => ({
  ...NOTHING_LOADED,
  chosenLevel: AUTOMATIC_LEVEL,
  hasSubtitles: true,
  volume: _STARTING_VOLUME,
  isStageVisible: false,
  isBigScreen: false,
  isLightsOff: false,
}));
