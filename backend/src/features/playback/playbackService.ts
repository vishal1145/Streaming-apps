import { env } from "@/core/config";
import { accessDenied, notFound, signInRequired } from "@/core/error-handling";
import type { SessionIdentity } from "@/core/http";
import { isLinkSignatureValid, seekSheetName, signLink } from "@/core/storage";
import { ROLE_RANK } from "@/shared/constants";
import { secondsFromNow } from "@/shared/lib";
import { buildMainPlaylist, buildSubtitlePlaylist } from "./buildPlaylist";
import { streamLinkExpired, videoNotReady } from "./playbackErrors";
import * as playbackRepository from "./playbackRepository";
import type { PlayableVideo, StoredSeekFrames, Viewer } from "./types/playback";

const _LINK_WORKS_FOR_SECONDS = 21_600;
const _LONGEST_GAP_BETWEEN_BEATS_SECONDS = 20;
const _COUNTS_AS_FINISHED_SHARE = 0.95;
const _MS_PER_SECOND = 1000;

function _signedAddress(videoId: string): string {
  return `videos/${videoId}`;
}

function _isAdmin(session: SessionIdentity | null): boolean {
  return session !== null && ROLE_RANK[session.role] >= ROLE_RANK.ADMIN;
}

async function _findWatchableVideo(videoId: string, session: SessionIdentity | null): Promise<PlayableVideo> {
  const video = await playbackRepository.findVideo(videoId);
  if (video === null || (!video.isTitleLive && !_isAdmin(session))) throw notFound("That video");
  if (video.needsAccount && session === null) throw signInRequired();
  if (!video.isReady) throw videoNotReady();
  return video;
}

function _describeSeekFrames({ folderPath, ...frames }: StoredSeekFrames, mediaAddress: string) {
  const sheetCount = Math.ceil(frames.frameCount / frames.framesPerSheet);
  const sheetUrls = Array.from(
    { length: sheetCount },
    (_, position) => `${mediaAddress}/files/${folderPath}/${seekSheetName(position + 1)}`,
  );
  return { ...frames, sheetUrls };
}

export async function preparePlayback(videoId: string, session: SessionIdentity | null) {
  const userId = session?.userId ?? null;
  const [video, resumeAtSeconds] = await Promise.all([
    _findWatchableVideo(videoId, session),
    userId === null ? 0 : playbackRepository.findPlace(userId, videoId),
  ]);
  const linkExpiresAt = secondsFromNow(_LINK_WORKS_FOR_SECONDS + video.durationSeconds);
  const signature = signLink(_signedAddress(videoId), linkExpiresAt);
  const mediaAddress = `${env.API_PUBLIC_URL}/media/${signature}/${videoId}`;
  return {
    resumeAtSeconds,
    playlistUrl: `${mediaAddress}/main.m3u8`,
    scenes: [...video.scenes],
    seekFrames: video.seekFrames && _describeSeekFrames(video.seekFrames, mediaAddress),
  };
}

export async function startPlayback(videoId: string, { session, country, device }: Viewer) {
  const prepared = await preparePlayback(videoId, session);
  const userId = session?.userId ?? null;
  const watchSessionId = await playbackRepository.openWatchSession({ videoId, userId, country, device });
  return { ...prepared, watchSessionId };
}

export async function recordBeat(
  sessionId: string,
  positionSeconds: number,
  session: SessionIdentity | null,
): Promise<void> {
  const watching = await playbackRepository.findWatchSession(sessionId);
  if (watching === null) throw notFound("That watch session");
  const userId = session?.userId ?? null;
  if (watching.userId !== userId) throw accessDenied();

  const secondsSinceLastBeat = Math.round((Date.now() - watching.lastBeatAt.getTime()) / _MS_PER_SECOND);
  await playbackRepository.addWatchedTime(
    sessionId,
    Math.min(_LONGEST_GAP_BETWEEN_BEATS_SECONDS, Math.max(0, secondsSinceLastBeat)),
  );
  if (userId === null) return;

  const { durationSeconds } = watching.video;
  const isFinished = durationSeconds > 0 && positionSeconds >= durationSeconds * _COUNTS_AS_FINISHED_SHARE;
  await playbackRepository.savePlace(userId, watching.videoId, positionSeconds, isFinished);
}

export function checkStreamLink(signature: string, videoId: string): void {
  if (!isLinkSignatureValid(_signedAddress(videoId), signature)) throw streamLinkExpired();
}

export async function readMainPlaylist(videoId: string): Promise<string> {
  const [qualities, subtitles] = await Promise.all([
    playbackRepository.findQualities(videoId),
    playbackRepository.findSubtitles(videoId),
  ]);
  if (qualities.length === 0) throw notFound("That video");
  return buildMainPlaylist(qualities, subtitles);
}

export async function readSubtitlePlaylist(subtitleId: string, videoId: string): Promise<string> {
  const subtitle = await playbackRepository.findSubtitleFile(subtitleId, videoId);
  if (subtitle === null) throw notFound("That subtitle");
  return buildSubtitlePlaylist(subtitle.filePath, subtitle.video.durationSeconds);
}
