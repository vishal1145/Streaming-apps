import { env } from "@/core/config";
import { guardJob, reportError } from "@/core/error-handling";
import { createWorker, QUEUE_NAMES } from "@/core/queue";
import { checkEncoder, convertVideo, reportWorkerIsAlive } from "@/features/transcoding";
import type { ConversionJobData } from "@/features/transcoding";
import type { RunningPart } from "./types/running";

const _REPORT_EVERY_MS = 15_000;

async function _reportIn(): Promise<void> {
  try {
    await reportWorkerIsAlive();
  } catch (error) {
    reportError(error, "The worker could not report that it is running.");
  }
}

export async function startWorker(): Promise<RunningPart> {
  await checkEncoder();
  const worker = createWorker<ConversionJobData>(
    QUEUE_NAMES.transcoding,
    guardJob("conversion", convertVideo),
    env.VIDEOS_AT_ONCE,
  );
  void worker.run();
  const reports = setInterval(() => void _reportIn(), _REPORT_EVERY_MS);
  await _reportIn();

  async function close(isUrgent: boolean): Promise<void> {
    clearInterval(reports);
    await worker.close(isUrgent);
  }
  return { finish: () => close(false), stopNow: () => close(true) };
}
