import { rm } from "node:fs/promises";
import { join } from "node:path";
import { AppError, describeError, isWorthRetrying, reportError } from "@/core/error-handling";
import { mediaStore, resolveInside, uploadFolder, videoFolder } from "@/core/storage";
import { readWantedQualities } from "@/features/settings";
import type { JobHandler } from "@/core/queue";
import * as conversionRepository from "./conversionRepository";
import { encodeQuality, PLAYLIST_NAME } from "./encodeQuality";
import { inspectVideo } from "./inspectVideo";
import { goLiveHeight, planQualities } from "./planQualities";
import { tryHoverClip, trySeekFrames } from "./previewFilesService";
import { WORKER_NAME } from "./workerReports";
import type {
  ConversionStep,
  ConversionJobData,
  ConversionTicket,
  EncodingPlan,
  FinishedQuality,
  SourceVideo,
} from "./types/conversion";

const _SUBTITLES = "subtitles";

function _progressNoter(jobId: string, step: ConversionStep) {
  let lastPercent = -1;
  return function noteWhenChanged(percent: number): void {
    if (percent === lastPercent) return;
    lastPercent = percent;
    conversionRepository
      .noteProgress(jobId, step, percent)
      .catch((error: unknown) => reportError(error, "Saving the conversion progress failed."));
  };
}

function _playlistPathOf(uploadId: string, qualityName: string): string {
  return `${uploadId}/${qualityName}/${PLAYLIST_NAME}`;
}

async function _makeQuality(
  ticket: ConversionTicket,
  source: SourceVideo,
  plan: EncodingPlan,
): Promise<FinishedQuality> {
  const outputFolder = join(videoFolder(ticket.videoId), ticket.uploadId, plan.name);
  const encoded = await encodeQuality({
    source,
    plan,
    sourcePath: resolveInside(uploadFolder(), ticket.sourcePath),
    outputFolder,
    onProgress: _progressNoter(ticket.jobId, plan.step),
  });
  await mediaStore().publishFolder(outputFolder);
  return {
    qualityPixels: plan.heightPixels,
    playlistPath: _playlistPathOf(ticket.uploadId, plan.name),
    framesPerSecond: source.framesPerSecond,
    encoded,
  };
}

async function _makeQualities(
  ticket: ConversionTicket,
  source: SourceVideo,
  plans: readonly EncodingPlan[],
): Promise<void> {
  const { videoId, uploadId, finishedQualities } = ticket;
  const { durationSeconds } = source;
  const goesLiveAt = goLiveHeight(plans);
  let isLive = finishedQualities.length > 0;
  let unpublished: FinishedQuality[] = [];

  for (const plan of plans.filter(({ heightPixels }) => !finishedQualities.includes(heightPixels))) {
    const quality = await _makeQuality(ticket, source, plan);
    unpublished.push(quality);
    if (!isLive && plan.heightPixels < goesLiveAt) continue;
    const { playlistPath } = quality;
    await conversionRepository.publishVideo({
      videoId,
      uploadId,
      durationSeconds,
      qualities: unpublished,
      seekFrames: isLive ? null : await trySeekFrames({ videoId, playlistPath, durationSeconds }),
    });
    unpublished = [];
    isLive = true;
  }
}

async function _removeOlderFiles({ videoId, uploadId, sourcePath }: ConversionTicket): Promise<void> {
  const folder = videoFolder(videoId);
  await mediaStore().removeOtherFolders(folder, [uploadId, _SUBTITLES]);
  await mediaStore().removeWorkingCopy(join(folder, uploadId));

  const original = resolveInside(uploadFolder(), sourcePath);
  await rm(original, { force: true });
  await rm(`${original}.json`, { force: true });
}

async function _convert(ticket: ConversionTicket): Promise<void> {
  const source = await inspectVideo(resolveInside(uploadFolder(), ticket.sourcePath));
  await conversionRepository.saveDuration(ticket.videoId, source.durationSeconds);

  const plans = planQualities(source, await readWantedQualities());
  await _makeQualities(ticket, source, plans);
  await tryHoverClip({
    videoId: ticket.videoId,
    playlistPath: _playlistPathOf(ticket.uploadId, `${goLiveHeight(plans)}p`),
    durationSeconds: source.durationSeconds,
  });
  await conversionRepository.finishJob(ticket.jobId);
  await _removeOlderFiles(ticket);
}

function _plainReason(error: unknown): string {
  const { kind, message } = describeError(error);
  if (kind !== "internal" || error instanceof AppError) return message;
  return error instanceof Error ? error.message : "The conversion stopped unexpectedly.";
}

async function _recordFailure({ jobId, videoId }: ConversionTicket, error: unknown, isLastTry: boolean): Promise<void> {
  if (!(await conversionRepository.doesVideoExist(videoId))) {
    await mediaStore().removeFolder(videoFolder(videoId));
    return;
  }
  if (isLastTry) await conversionRepository.failJob(jobId, videoId, _plainReason(error));
  else await conversionRepository.waitForRetry(jobId, _plainReason(error));
}

export const convertVideo: JobHandler<ConversionJobData> = async function convertVideo(job) {
  const ticket = await conversionRepository.startJob(job.data.jobId, WORKER_NAME);
  try {
    await _convert(ticket);
  } catch (error) {
    const hasTriesLeft = job.attemptsMade + 1 < (job.opts.attempts ?? 1);
    await _recordFailure(ticket, error, !hasTriesLeft || !isWorthRetrying(error));
    throw error;
  }
};
