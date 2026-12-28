import { stopOnUnexpectedFailure } from "@/core/error-handling";
import { logger } from "@/core/logging";

stopOnUnexpectedFailure(() => Promise.resolve());
logger.info("Worker started. No queues are registered yet.");
