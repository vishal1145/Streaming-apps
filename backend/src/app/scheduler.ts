import { database } from "@/core/database";
import { reportError, stopOnUnexpectedFailure } from "@/core/error-handling";
import { logger } from "@/core/logging";
import { removeExpiredSignIns } from "@/features/auth";

const _CLEAN_UP_EVERY_MS = 3_600_000;

async function _cleanUp(): Promise<void> {
  try {
    await removeExpiredSignIns();
  } catch (error) {
    reportError(error, "Removing expired sessions and sign-in codes failed.");
  }
}

stopOnUnexpectedFailure(() => database.$disconnect());
setInterval(() => void _cleanUp(), _CLEAN_UP_EVERY_MS);
await _cleanUp();
logger.info("Scheduler started. Expired sessions and sign-in codes are removed every hour.");
