import { database } from "@/core/database";
import { reportError, stopOnUnexpectedFailure } from "@/core/error-handling";
import { logger } from "@/core/logging";
import { removeExpiredSignIns } from "@/features/auth";
import { queueForgottenJobs } from "@/features/transcoding";
import { removeAbandonedUploads } from "@/features/uploads";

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

stopOnUnexpectedFailure(() => database.$disconnect());
setInterval(() => void _cleanUp(), _CLEAN_UP_EVERY_MS);
await _cleanUp();
logger.info("Scheduler started. Every hour it clears old sign-ins and uploads, and restarts forgotten conversions.");
