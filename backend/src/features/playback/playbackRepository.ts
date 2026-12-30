import { database } from "@/core/database";
import type { NewWatchSession, OpenWatchSession, PlayableVideo, StreamQuality, StreamSubtitle } from "./types/playback";

export async function findVideo(videoId: string): Promise<PlayableVideo | null> {
  const video = await database.video.findUnique({
    where: { id: videoId },
    select: {
      id: true,
      status: true,
      durationSeconds: true,
      needsAccount: true,
      title: { select: { status: true } },
      scenes: { orderBy: { startsAtSeconds: "asc" }, select: { name: true, startsAtSeconds: true } },
      seekFrames: { omit: { videoId: true } },
    },
  });
  if (video === null) return null;
  const { status, title, ...details } = video;
  return { ...details, isReady: status === "READY", isTitleLive: title.status === "LIVE" };
}

export async function findQualities(videoId: string): Promise<StreamQuality[]> {
  return database.videoRendition.findMany({
    where: { videoId },
    orderBy: { bitrateKbps: "asc" },
    omit: { id: true, videoId: true, sizeBytes: true },
  });
}

export async function findSubtitles(videoId: string): Promise<StreamSubtitle[]> {
  return database.subtitle.findMany({
    where: { videoId },
    orderBy: { label: "asc" },
    select: { id: true, language: true, label: true },
  });
}

export async function findSubtitleFile(subtitleId: string, videoId: string) {
  return database.subtitle.findFirst({
    where: { id: subtitleId, videoId },
    select: { filePath: true, video: { select: { durationSeconds: true } } },
  });
}

export async function findPlace(userId: string, videoId: string): Promise<number> {
  const progress = await database.watchProgress.findUnique({ where: { userId_videoId: { userId, videoId } } });
  return progress === null || progress.isFinished ? 0 : progress.positionSeconds;
}

export async function openWatchSession(session: NewWatchSession): Promise<string> {
  const { id } = await database.watchSession.create({ data: session, select: { id: true } });
  return id;
}

export async function findWatchSession(sessionId: string): Promise<OpenWatchSession | null> {
  return database.watchSession.findUnique({
    where: { id: sessionId },
    select: {
      id: true,
      videoId: true,
      userId: true,
      lastBeatAt: true,
      video: { select: { durationSeconds: true } },
    },
  });
}

export async function addWatchedTime(sessionId: string, seconds: number): Promise<void> {
  await database.watchSession.update({
    where: { id: sessionId },
    data: { watchedSeconds: { increment: seconds }, lastBeatAt: new Date() },
  });
}

export async function savePlace(
  userId: string,
  videoId: string,
  positionSeconds: number,
  isFinished: boolean,
): Promise<void> {
  const place = { positionSeconds, isFinished };
  await database.watchProgress.upsert({
    where: { userId_videoId: { userId, videoId } },
    create: { userId, videoId, ...place },
    update: place,
  });
}
