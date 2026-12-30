import { readdir, rm } from "node:fs/promises";
import { join } from "node:path";
import { AppError, describeError, isWorthRetrying, reportError } from "@/core/error-handling";
import { resolveInside, uploadFolder, videoFolder } from "@/core/storage";
import { readWantedQualities } from "@/features/settings";
import type { JobHandler } from "@/core/queue";
import * as conversionRepository from "./conversionRepository";
import { encodeQuality, PLAYLIST_NAME } from "./encodeQuality";
import { inspectVideo } from "./inspectVideo";
import { planQualities } from "./planQualities";
import { WORKER_NAME } from "./workerReports";
import type {
  ConversionStep,
  ConversionJobData,
  ConversionTicket,
  EncodingPlan,
  SourceVideo,
} from "./types/conversion";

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

async function _makeQuality(ticket: ConversionTicket, source: SourceVideo, plan: EncodingPlan): Promise<void> {
  const encoded = await encodeQuality({
    source,
    plan,
    sourcePath: resolveInside(uploadFolder(), ticket.sourcePath),
    outputFolder: join(videoFolder(ticket.videoId), ticket.uploadId, plan.name),
    onProgress: _progressNoter(ticket.jobId, plan.step),
  });
  await conversionRepository.publishQuality({
    videoId: ticket.videoId,
    qualityPixels: plan.heightPixels,
    playlistPath: `${ticket.uploadId}/${plan.name}/${PLAYLIST_NAME}`,
    framesPerSecond: source.framesPerSecond,
    encoded,
  });
}

async function _removeOlderFiles({ videoId, uploadId, sourcePath }: ConversionTicket): Promise<void> {
  const folder = videoFolder(videoId);
  const folderNames = await readdir(folder);
  const older = folderNames.filter((name) => name !== uploadId && name !== "subtitles");
  await Promise.all(older.map((name) => rm(join(folder, name), { recursive: true, force: true })));

  const original = resolveInside(uploadFolder(), sourcePath);
  await rm(original, { force: true });
  await rm(`${original}.json`, { force: true });
}

async function _convert(ticket: ConversionTicket): Promise<void> {
  const source = await inspectVideo(resolveInside(uploadFolder(), ticket.sourcePath));
  await conversionRepository.saveDuration(ticket.videoId, source.durationSeconds);

  const plans = planQualities(source, await readWantedQualities());
  for (const plan of plans) {
    if (!ticket.finishedQualities.includes(plan.heightPixels)) await _makeQuality(ticket, source, plan);
  }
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
    await rm(videoFolder(videoId), { recursive: true, force: true });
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
