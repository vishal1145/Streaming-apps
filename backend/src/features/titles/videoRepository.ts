import { database } from "@/core/database";
import type { NewSubtitle, NewVideo, SceneList, VideoChange, VideoWanted } from "./types/video";

const _FIRST_SEASON = 1;

export async function findVideos(titleId: string) {
  return database.video.findMany({
    where: { titleId },
    orderBy: [{ kind: "asc" }, { episodeNumber: "asc" }],
    include: {
      renditions: { select: { qualityPixels: true }, orderBy: { qualityPixels: "asc" } },
      subtitles: { select: { id: true, language: true, label: true }, orderBy: { label: "asc" } },
      scenes: { select: { id: true, name: true, startsAtSeconds: true }, orderBy: { startsAtSeconds: "asc" } },
      transcodeJobs: { select: { status: true, failureReason: true }, orderBy: { createdAt: "desc" }, take: 1 },
    },
  });
}

export async function findTitleKind(titleId: string) {
  return database.title.findUnique({ where: { id: titleId }, select: { name: true, kind: true } });
}

export async function findVideoName(videoId: string) {
  return database.video.findUnique({
    where: { id: videoId },
    select: { name: true, title: { select: { name: true } } },
  });
}

export async function findMatchingVideo({ titleId, kind, episodeNumber }: VideoWanted): Promise<string | null> {
  const video = await database.video.findFirst({ where: { titleId, kind, episodeNumber }, select: { id: true } });
  return video?.id ?? null;
}

export async function findLastEpisodeNumber(titleId: string): Promise<number> {
  const { _max } = await database.video.aggregate({
    where: { titleId, kind: "EPISODE" },
    _max: { episodeNumber: true },
  });
  return _max.episodeNumber ?? 0;
}

export async function createVideo({ titleId, kind, ...details }: NewVideo): Promise<string> {
  const season =
    kind === "EPISODE"
      ? await database.season.upsert({
          where: { titleId_number: { titleId, number: _FIRST_SEASON } },
          create: { titleId, number: _FIRST_SEASON },
          update: {},
        })
      : null;
  const video = await database.video.create({
    data: { titleId, kind, seasonId: season?.id, ...details },
    select: { id: true },
  });
  return video.id;
}

export async function changeVideo(videoId: string, change: VideoChange): Promise<void> {
  await database.video.update({ where: { id: videoId }, data: change });
}

export async function deleteVideo(videoId: string) {
  return database.video.delete({
    where: { id: videoId },
    select: { name: true, title: { select: { name: true } } },
  });
}

export async function deleteVideoWithoutFile(videoId: string): Promise<void> {
  await database.video.deleteMany({
    where: { id: videoId, renditions: { none: {} }, uploads: { none: {} } },
  });
}

export async function replaceScenes(videoId: string, scenes: SceneList): Promise<void> {
  await database.$transaction([
    database.scene.deleteMany({ where: { videoId } }),
    database.scene.createMany({ data: scenes.map((scene) => ({ ...scene, videoId })) }),
  ]);
}

export async function saveSubtitle({ videoId, language, label, filePath }: NewSubtitle): Promise<void> {
  await database.subtitle.upsert({
    where: { videoId_language: { videoId, language } },
    create: { videoId, language, label, filePath },
    update: { label, filePath },
  });
}

export async function deleteSubtitle(videoId: string, language: string): Promise<string> {
  const { filePath } = await database.subtitle.delete({ where: { videoId_language: { videoId, language } } });
  return filePath;
}
