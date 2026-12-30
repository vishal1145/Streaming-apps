import { rm, stat } from "node:fs/promises";
import { env } from "@/core/config";
import { notFound } from "@/core/error-handling";
import { artworkAddress, readDiskSpace, resolveInside, uploadFolder } from "@/core/storage";
import { recordChange } from "@/features/audit-log";
import { findOrCreateVideo, removeEmptyVideo } from "@/features/titles";
import { queueConversion } from "@/features/transcoding";
import { daysInSeconds, secondsFromNow } from "@/shared/lib";
import type { NewUpload } from "./types/upload";
import { diskAlmostFull, fileDoesNotMatch } from "./uploadErrors";
import * as uploadRepository from "./uploadRepository";

const _FULL_PERCENT = 100;
const _ABANDONED_AFTER_DAYS = 7;

async function _refuseWhenDiskIsFull(sizeBytes: number): Promise<void> {
  const { totalBytes, freeBytes } = await readDiskSpace();
  const mustStayFree = (totalBytes * env.KEEP_FREE_DISK_PERCENT) / _FULL_PERCENT;
  if (freeBytes - sizeBytes < mustStayFree) throw diskAlmostFull();
}

async function _receivedBytes(uploadId: string): Promise<number> {
  try {
    return (await stat(resolveInside(uploadFolder(), uploadId))).size;
  } catch {
    return 0;
  }
}

export async function startUpload(wanted: NewUpload, actorId: string) {
  const { titleId, videoKind, episodeNumber, fileName, sizeBytes } = wanted;
  await _refuseWhenDiskIsFull(sizeBytes);
  const videoId = await findOrCreateVideo({ titleId, kind: videoKind, episodeNumber });
  const uploadId = await uploadRepository.createUpload({ videoId, uploadedById: actorId, fileName, sizeBytes });
  await recordChange({ actorId, action: "uploaded", subjectKind: "video", subjectId: videoId, summary: fileName });
  return { uploadId, videoId };
}

export async function listUploads() {
  const uploads = await uploadRepository.findUploads();
  return Promise.all(
    uploads.map(async ({ id, fileName, sizeBytes, status, video, transcodeJobs }) => {
      const [job] = transcodeJobs;
      const isReceiving = status === "RECEIVING";
      return {
        id,
        fileName,
        jobId: job?.id ?? null,
        titleName: video.title.name,
        videoName: video.name,
        backdropUrl: artworkAddress(video.title.backdropPath),
        sizeBytes: Number(sizeBytes),
        receivedBytes: isReceiving ? await _receivedBytes(id) : Number(sizeBytes),
        stage: isReceiving ? ("RECEIVING" as const) : (job?.status ?? ("QUEUED" as const)),
        currentStep: job?.currentStep ?? null,
        progressPercent: job?.progressPercent ?? 0,
        problem: job?.status === "FAILED" ? job.failureReason : null,
        finishedAt: job?.finishedAt ?? null,
      };
    }),
  );
}

export async function checkExpectedFile(uploadId: string, sizeBytes?: number): Promise<void> {
  const upload = await uploadRepository.findUpload(uploadId);
  if (upload?.status !== "RECEIVING") throw notFound("That upload");
  if (sizeBytes !== undefined && upload.sizeBytes !== BigInt(sizeBytes)) throw fileDoesNotMatch();
}

export async function finishUpload(uploadId: string): Promise<void> {
  const videoId = await uploadRepository.markReceived(uploadId);
  if (videoId !== null) await queueConversion(videoId, uploadId);
}

export async function removeUpload(uploadId: string): Promise<void> {
  const upload = await uploadRepository.findUpload(uploadId);
  if (upload === null) throw notFound("That upload");
  await uploadRepository.deleteUpload(uploadId);
  await removeEmptyVideo(upload.videoId);
  const original = resolveInside(uploadFolder(), uploadId);
  await Promise.all([rm(original, { force: true }), rm(`${original}.json`, { force: true })]);
}

export async function removeAbandonedUploads(): Promise<void> {
  const abandoned = await uploadRepository.findUnfinishedBefore(secondsFromNow(-daysInSeconds(_ABANDONED_AFTER_DAYS)));
  for (const { id } of abandoned) await removeUpload(id);
}
