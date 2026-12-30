import { mkdir, rm, writeFile } from "node:fs/promises";
import { invalidInput, notFound } from "@/core/error-handling";
import { resolveInside, videoFolder } from "@/core/storage";
import { recordChange } from "@/features/audit-log";
import { toWebVtt } from "./toWebVtt";
import type { SceneList, VideoChange, VideoWanted } from "./types/video";
import * as videoRepository from "./videoRepository";

const _SUBTITLES = "subtitles";

export async function listVideos(titleId: string) {
  const videos = await videoRepository.findVideos(titleId);
  return videos.map(({ renditions, transcodeJobs: [lastJob], ...video }) => ({
    ...video,
    isConverting: lastJob?.status === "QUEUED" || lastJob?.status === "RUNNING",
    readyQualities: renditions.map((rendition) => rendition.qualityPixels),
    problem: lastJob?.status === "FAILED" ? lastJob.failureReason : null,
  }));
}

export async function findOrCreateVideo(wanted: VideoWanted): Promise<string> {
  const title = await videoRepository.findTitleKind(wanted.titleId);
  if (title === null) throw notFound("That title");
  const isEpisode = wanted.kind === "EPISODE";
  if (wanted.kind !== "TRAILER" && isEpisode !== (title.kind === "SERIES")) {
    throw invalidInput("A series takes episodes. A film or short takes one main video.");
  }

  const episodeNumber = isEpisode
    ? (wanted.episodeNumber ?? (await videoRepository.findLastEpisodeNumber(wanted.titleId)) + 1)
    : undefined;
  const existingId = await videoRepository.findMatchingVideo({ ...wanted, episodeNumber });
  if (existingId !== null) return existingId;

  const nameByKind = { FEATURE: title.name, TRAILER: "Official trailer", EPISODE: `Episode ${episodeNumber}` };
  return videoRepository.createVideo({
    ...wanted,
    episodeNumber,
    name: nameByKind[wanted.kind],
    needsAccount: wanted.kind !== "TRAILER" && title.kind !== "SHORT",
  });
}

export async function removeEmptyVideo(videoId: string): Promise<void> {
  await videoRepository.deleteVideoWithoutFile(videoId);
}

async function _recordVideoChange(videoId: string, action: string, actorId: string): Promise<void> {
  const video = await videoRepository.findVideoName(videoId);
  if (video === null) throw notFound("That video");
  const summary = video.name === video.title.name ? video.name : `${video.title.name} · ${video.name}`;
  await recordChange({ actorId, action, subjectKind: "video", subjectId: videoId, summary });
}

export async function changeVideo(videoId: string, change: VideoChange, actorId: string): Promise<void> {
  await videoRepository.changeVideo(videoId, change);
  await _recordVideoChange(videoId, "edited", actorId);
}

export async function deleteVideo(videoId: string, actorId: string): Promise<void> {
  const { name, title } = await videoRepository.deleteVideo(videoId);
  await rm(videoFolder(videoId), { recursive: true, force: true });
  const summary = `${title.name} · ${name}`;
  await recordChange({ actorId, action: "deleted", subjectKind: "video", subjectId: videoId, summary });
}

export async function replaceScenes(videoId: string, scenes: SceneList, actorId: string): Promise<void> {
  await _recordVideoChange(videoId, "changed the scenes of", actorId);
  await videoRepository.replaceScenes(videoId, scenes);
}

export async function saveSubtitle(
  subtitle: { videoId: string; language: string; label: string; text: string },
  actorId: string,
): Promise<void> {
  const { videoId, language, label, text } = subtitle;
  const webVtt = toWebVtt(text);
  await _recordVideoChange(videoId, `added ${label} subtitles to`, actorId);

  const folder = resolveInside(videoFolder(videoId), _SUBTITLES);
  const filePath = `${language}-${Date.now().toString(36)}.vtt`;
  await mkdir(folder, { recursive: true });
  await writeFile(resolveInside(folder, filePath), webVtt);
  await videoRepository.saveSubtitle({ videoId, language, label, filePath });
}

export async function deleteSubtitle(videoId: string, language: string, actorId: string): Promise<void> {
  const filePath = await videoRepository.deleteSubtitle(videoId, language);
  await rm(resolveInside(videoFolder(videoId), _SUBTITLES, filePath), { force: true });
  await _recordVideoChange(videoId, `removed ${language} subtitles from`, actorId);
}
