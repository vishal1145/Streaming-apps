import { reportError } from "@/core/error-handling";
import { removeExpiredSignIns } from "@/features/auth";
import { queueForgottenJobs } from "@/features/transcoding";
import { removeAbandonedUploads } from "@/features/uploads";
import type { RunningPart } from "./types/running";

const _CLEAN_UP_EVERY_MS = 3_600_000;
const _CLEAN_UPS = [removeExpiredSignIns, removeAbandonedUploads, queueForgottenJobs];

async function _cleanUp(): Promise<void> {
  for (const removeOldRecords of _CLEAN_UPS) {
    try {
      await removeOldRecords();
    } catch (error) {
      reportError(error, `The clean-up "${removeOldRecords.name}" failed.`);
    }
  }
}

export async function startScheduler(): Promise<RunningPart> {
  const cleanUps = setInterval(() => void _cleanUp(), _CLEAN_UP_EVERY_MS);
  await _cleanUp();

  const stop = async () => clearInterval(cleanUps);
  return { finish: stop, stopNow: stop };
}
