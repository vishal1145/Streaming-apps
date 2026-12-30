import { database } from "@/core/database";
import { notFound } from "@/core/error-handling";
import type { ConversionStep, ConversionTicket, FinishedQuality, FinishedVideo } from "./types/conversion";

const _BITS_PER_KILOBIT = 1000;
const _JOBS_SHOWN = 50;

export async function createJob(videoId: string, uploadId: string): Promise<string> {
  const [job] = await database.$transaction([
    database.transcodeJob.create({ data: { videoId, uploadId }, select: { id: true } }),
    database.video.updateMany({ where: { id: videoId, renditions: { none: {} } }, data: { status: "PROCESSING" } }),
  ]);
  return job.id;
}

export async function putBackInQueue(jobId: string): Promise<number> {
  const job = await database.transcodeJob.update({
    where: { id: jobId, status: "FAILED" },
    data: { status: "QUEUED", failureReason: null, finishedAt: null, progressPercent: 0 },
  });
  await database.video.updateMany({ where: { id: job.videoId, status: "FAILED" }, data: { status: "PROCESSING" } });
  return job.attempts;
}

export async function findQueuedBefore(createdBefore: Date) {
  return database.transcodeJob.findMany({
    where: { status: "QUEUED", createdAt: { lt: createdBefore } },
    select: { id: true, attempts: true },
  });
}

export async function startJob(jobId: string, workerName: string): Promise<ConversionTicket> {
  const job = await database.transcodeJob.findUnique({
    where: { id: jobId },
    select: { videoId: true, uploadId: true, upload: { select: { storagePath: true } } },
  });
  if (job === null) throw notFound("That conversion job");

  await database.transcodeJob.update({
    where: { id: jobId },
    data: {
      status: "RUNNING",
      failureReason: null,
      workerName,
      currentStep: "CHECK",
      attempts: { increment: 1 },
      startedAt: new Date(),
    },
  });
  const finished = await database.videoRendition.findMany({
    where: { videoId: job.videoId, playlistPath: { startsWith: `${job.uploadId}/` } },
    select: { qualityPixels: true },
  });
  return {
    jobId,
    videoId: job.videoId,
    uploadId: job.uploadId,
    sourcePath: job.upload.storagePath,
    finishedQualities: finished.map((rendition) => rendition.qualityPixels),
  };
}

export async function noteProgress(jobId: string, currentStep: ConversionStep, progressPercent: number): Promise<void> {
  await database.transcodeJob.updateMany({ where: { id: jobId }, data: { currentStep, progressPercent } });
}

export async function saveDuration(videoId: string, durationSeconds: number): Promise<void> {
  await database.video.updateMany({
    where: { id: videoId, renditions: { none: {} } },
    data: { durationSeconds: Math.round(durationSeconds) },
  });
}

function _renditionOf({ qualityPixels, playlistPath, encoded, framesPerSecond }: FinishedQuality) {
  return {
    qualityPixels,
    playlistPath,
    framesPerSecond,
    widthPixels: encoded.widthPixels,
    heightPixels: encoded.heightPixels,
    codecs: encoded.codecs,
    bitrateKbps: Math.ceil(encoded.peakBitsPerSecond / _BITS_PER_KILOBIT),
    averageKbps: Math.ceil(encoded.averageBitsPerSecond / _BITS_PER_KILOBIT),
    sizeBytes: BigInt(encoded.sizeBytes),
  };
}

export async function publishVideo(video: FinishedVideo): Promise<void> {
  const { videoId, uploadId, durationSeconds, qualities, seekFrames } = video;
  const renditions = qualities.map(_renditionOf);
  await database.$transaction([
    database.videoRendition.deleteMany({
      where: { videoId, NOT: { playlistPath: { startsWith: `${uploadId}/` } } },
    }),
    database.video.updateMany({
      where: { id: videoId, NOT: { hoverClipPath: { startsWith: `${uploadId}/` } } },
      data: { hoverClipPath: null },
    }),
    database.seekFrames.deleteMany({ where: { videoId, NOT: { folderPath: { startsWith: `${uploadId}/` } } } }),
    ...(seekFrames === null
      ? []
      : [
          database.seekFrames.upsert({
            where: { videoId },
            create: { videoId, ...seekFrames },
            update: seekFrames,
          }),
        ]),
    ...renditions.map((rendition) =>
      database.videoRendition.upsert({
        where: { videoId_qualityPixels: { videoId, qualityPixels: rendition.qualityPixels } },
        create: { videoId, ...rendition },
        update: rendition,
      }),
    ),
    database.video.update({
      where: { id: videoId },
      data: { status: "READY", durationSeconds: Math.round(durationSeconds) },
    }),
  ]);
}

export async function finishJob(jobId: string): Promise<void> {
  await database.transcodeJob.update({
    where: { id: jobId },
    data: { status: "DONE", currentStep: "READY", progressPercent: 100, finishedAt: new Date() },
  });
}

export async function waitForRetry(jobId: string, failureReason: string): Promise<void> {
  await database.transcodeJob.updateMany({ where: { id: jobId }, data: { status: "QUEUED", failureReason } });
}

export async function failJob(jobId: string, videoId: string, failureReason: string): Promise<void> {
  await database.$transaction([
    database.transcodeJob.updateMany({
      where: { id: jobId },
      data: { status: "FAILED", failureReason, finishedAt: new Date() },
    }),
    database.video.updateMany({ where: { id: videoId, renditions: { none: {} } }, data: { status: "FAILED" } }),
  ]);
}

export async function doesVideoExist(videoId: string): Promise<boolean> {
  return (await database.video.count({ where: { id: videoId } })) > 0;
}

export async function findRecentJobs() {
  return database.transcodeJob.findMany({
    orderBy: { createdAt: "desc" },
    take: _JOBS_SHOWN,
    select: {
      id: true,
      status: true,
      currentStep: true,
      progressPercent: true,
      workerName: true,
      attempts: true,
      failureReason: true,
      startedAt: true,
      finishedAt: true,
      video: { select: { name: true, title: { select: { name: true } } } },
    },
  });
}
