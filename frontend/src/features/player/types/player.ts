import type { DataOf } from "@/core/http";
import type { Film, FilmVideo } from "@/features/catalog";

export type Playback = DataOf<"/playback/videos/{videoId}/start", "post">;

export type PreparedPlayback = DataOf<"/playback/videos/{videoId}/prepared">;

export type PreparedVideo = Readonly<{
  playback: Promise<PreparedPlayback>;
  startAtSeconds: number | undefined;
  preparedAt: number;
}>;

export type StartingPoint = Readonly<{ video: FilmVideo; startAtSeconds?: number }>;

export type Scene = Playback["scenes"][number];

export type SeekFrames = NonNullable<Playback["seekFrames"]>;

export type SheetSpot = Readonly<{ sheetUrl: string; column: number; row: number }>;

export type ScreenPlace = "stage" | "mini" | "big";

export type PictureSize = Readonly<{ width: number; height: number }>;

export type SubtitleSpace = Readonly<{
  screenHeight: number;
  pictureSize: PictureSize;
  coveredHeight: number;
}>;

export type StreamQuality = Readonly<{ level: number; label: string }>;

export type PlayerState = Readonly<{
  film: Film | null;
  video: FilmVideo | null;
  watchSessionId: string | null;
  scenes: readonly Scene[];
  seekFrames: SeekFrames | null;
  aimSeconds: number | null;
  heldSeconds: number | null;
  hasStarted: boolean;
  isPlaying: boolean;
  isWaiting: boolean;
  hasEnded: boolean;
  hasPicture: boolean;
  problem: string | null;
  seconds: number;
  durationSeconds: number;
  qualities: readonly StreamQuality[];
  chosenLevel: number;
  playingLevel: number;
  hasSubtitles: boolean;
  volume: number;
  isStageVisible: boolean;
  isBigScreen: boolean;
  isLightsOff: boolean;
}>;

export type StreamEvents = Readonly<{
  onQualities: (qualities: readonly StreamQuality[]) => void;
  onLevelChange: (level: number) => void;
  onLinkExpired: () => void;
  onFailure: () => void;
}>;

export type OpenStream = Readonly<{ chooseLevel: (level: number) => void; close: () => void }>;

export type TitleGateState = Readonly<{
  film: Film | null;
  open: (film: Film) => void;
  close: () => void;
}>;
