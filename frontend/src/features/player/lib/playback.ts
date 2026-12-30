import type { SessionStatus } from "@/core/auth";
import { mainVideosOf } from "@/features/catalog";
import type { Film, FilmVideo } from "@/features/catalog";
import type { Place } from "@/features/library";
import type { Crop } from "@/shared/types";
import type { PlayerState, Scene, ScreenPlace } from "../types/player";

const _SCENE_CROPS: readonly Crop[] = [
  { left: 50, top: 50, zoom: 1 },
  { left: 20, top: 40, zoom: 1.7 },
  { left: 78, top: 36, zoom: 1.9 },
  { left: 38, top: 74, zoom: 1.6 },
  { left: 62, top: 46, zoom: 1.3 },
];

export function canWatch(video: FilmVideo, status: SessionStatus): boolean {
  return status === "signedIn" || !video.needsAccount;
}

export function videoToPlay(film: Film, lastPlace: Place | undefined): FilmVideo | undefined {
  const videos = mainVideosOf(film);
  const lastPosition = videos.findIndex((video) => video.id === lastPlace?.videoId);
  if (lastPosition < 0) return videos[0];
  return lastPlace?.isFinished ? (videos[lastPosition + 1] ?? videos[0]) : videos[lastPosition];
}

export function videoAfter(film: Film, video: FilmVideo): FilmVideo | undefined {
  const videos = mainVideosOf(film);
  const position = videos.findIndex((candidate) => candidate.id === video.id);
  return position < 0 ? undefined : videos[position + 1];
}

export function sceneAt(scenes: readonly Scene[], seconds: number): Scene | undefined {
  return scenes.findLast((scene) => seconds >= scene.startsAtSeconds);
}

export function sceneCrop(scenes: readonly Scene[], scene: Scene | undefined): Crop | undefined {
  return scene && _SCENE_CROPS[scenes.indexOf(scene) % _SCENE_CROPS.length];
}

export function activePlace({ isBigScreen, hasStarted, isStageVisible }: PlayerState): ScreenPlace | null {
  if (isBigScreen) return "big";
  if (isStageVisible) return "stage";
  return hasStarted ? "mini" : null;
}

export function needsControls({ isPlaying, isWaiting, aimSeconds, problem }: PlayerState): boolean {
  return !isPlaying || isWaiting || aimSeconds !== null || problem !== null;
}

export function filmBeside(films: readonly Film[], film: Film, step: -1 | 1): Film | undefined {
  const position = films.findIndex((candidate) => candidate.id === film.id);
  return films.at((position + step) % films.length);
}

export function filmsAfter(films: readonly Film[], film: Film, howMany: number): Film[] {
  const position = films.findIndex((candidate) => candidate.id === film.id);
  return [...films.slice(position + 1), ...films.slice(0, Math.max(0, position))].slice(0, howMany);
}
