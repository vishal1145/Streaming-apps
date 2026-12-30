import { database } from "@/core/database";
import type { ConvertedVideo, SeekFrames } from "./types/previewFiles";

async function _findConverted(missing: { seekFrames: null } | { hoverClipPath: null }): Promise<ConvertedVideo[]> {
  const videos = await database.video.findMany({
    where: { status: "READY", renditions: { some: {} }, ...missing },
    select: {
      id: true,
      durationSeconds: true,
      renditions: { orderBy: { qualityPixels: "desc" }, take: 1, select: { playlistPath: true } },
    },
  });
  return videos.flatMap(({ id, durationSeconds, renditions }) =>
    renditions.map(({ playlistPath }) => ({ videoId: id, playlistPath, durationSeconds })),
  );
}

export async function findVideosWithoutSeekFrames(): Promise<ConvertedVideo[]> {
  return _findConverted({ seekFrames: null });
}

export async function findVideosWithoutHoverClip(): Promise<ConvertedVideo[]> {
  return _findConverted({ hoverClipPath: null });
}

export async function saveHoverClip(videoId: string, hoverClipPath: string): Promise<void> {
  await database.video.update({ where: { id: videoId }, data: { hoverClipPath } });
}

export async function saveSeekFrames(videoId: string, seekFrames: SeekFrames): Promise<void> {
  await database.seekFrames.upsert({
    where: { videoId },
    create: { videoId, ...seekFrames },
    update: seekFrames,
  });
}
