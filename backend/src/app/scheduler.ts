import { loadEnv } from "@/core/config";
import { createDatabase } from "@/core/database";
import { createErrorReporter, stopOnUnexpectedFailure } from "@/core/error-handling";
import { createLogger } from "@/core/logging";
import { createAuthRepository } from "@/features/auth";

const _CLEAN_UP_EVERY_MS = 3_600_000;

const _env = loadEnv();
const _logger = createLogger(_env);
const _errorReporter = createErrorReporter(_logger);
const _database = createDatabase(_env);
const _authRepository = createAuthRepository(_database);

async function _removeExpiredSignIns(): Promise<void> {
  try {
    await _authRepository.deleteExpired(new Date());
  } catch (error) {
    _errorReporter.report(error, "Removing expired sessions and sign-in codes failed.");
  }
}

stopOnUnexpectedFailure(_errorReporter, () => _database.$disconnect());
setInterval(() => void _removeExpiredSignIns(), _CLEAN_UP_EVERY_MS);
await _removeExpiredSignIns();
_logger.info("Scheduler started. Expired sessions and sign-in codes are removed every hour.");
