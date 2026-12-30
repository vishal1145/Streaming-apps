import { createQueue, QUEUE_NAMES } from "@/core/queue";
import { secondsFromNow } from "@/shared/lib";
import * as conversionRepository from "./conversionRepository";
import type { ConversionJobData } from "./types/conversion";

const _FORGOTTEN_AFTER_SECONDS = 600;

let _queue: ReturnType<typeof createQueue<ConversionJobData>> | null = null;

function _conversionQueue() {
  _queue ??= createQueue<ConversionJobData>(QUEUE_NAMES.transcoding);
  return _queue;
}

async function _addToQueue(jobId: string, attempts: number): Promise<void> {
  await _conversionQueue().add("convert", { jobId }, { jobId: `${jobId}-${attempts}` });
}

export async function queueConversion(videoId: string, uploadId: string): Promise<void> {
  const jobId = await conversionRepository.createJob(videoId, uploadId);
  await _addToQueue(jobId, 0);
}

export async function retryConversion(jobId: string): Promise<void> {
  const attempts = await conversionRepository.putBackInQueue(jobId);
  await _addToQueue(jobId, attempts);
}

export async function queueForgottenJobs(): Promise<void> {
  const forgotten = await conversionRepository.findQueuedBefore(secondsFromNow(-_FORGOTTEN_AFTER_SECONDS));
  for (const { id, attempts } of forgotten) await _addToQueue(id, attempts);
}
