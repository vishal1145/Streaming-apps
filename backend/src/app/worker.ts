import { env } from "@/core/config";
import { database } from "@/core/database";
import { guardJob, reportError, stopOnUnexpectedFailure } from "@/core/error-handling";
import { logger } from "@/core/logging";
import { createWorker, QUEUE_NAMES } from "@/core/queue";
import { prepareFolders } from "@/core/storage";
import { checkEncoder, convertVideo, reportWorkerIsAlive } from "@/features/transcoding";
import type { ConversionJobData } from "@/features/transcoding";

const _REPORT_EVERY_MS = 15_000;
const _STOP_SIGNALS = ["SIGINT", "SIGTERM"] as const;

async function _reportIn(): Promise<void> {
  try {
    await reportWorkerIsAlive();
  } catch (error) {
    reportError(error, "The worker could not report that it is running.");
  }
}

await checkEncoder();
await prepareFolders();
const _worker = createWorker<ConversionJobData>(
  QUEUE_NAMES.transcoding,
  guardJob("conversion", convertVideo),
  env.VIDEOS_AT_ONCE,
);

async function _finishThenStop(): Promise<void> {
  await _worker.close();
  await database.$disconnect();
  process.exit();
}

for (const signal of _STOP_SIGNALS) process.once(signal, () => void _finishThenStop());
stopOnUnexpectedFailure(() => _worker.close(true));
setInterval(() => void _reportIn(), _REPORT_EVERY_MS);
await _reportIn();
logger.info("Worker started. It converts uploaded videos.");
