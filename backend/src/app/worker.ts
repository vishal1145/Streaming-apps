import { loadEnv } from "@/core/config";
import { createErrorReporter, stopOnUnexpectedFailure } from "@/core/error-handling";
import { createLogger } from "@/core/logging";

const _logger = createLogger(loadEnv());

stopOnUnexpectedFailure(createErrorReporter(_logger), () => Promise.resolve());
_logger.info("Worker started. No queues are registered yet.");
