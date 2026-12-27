import { loadEnv } from "@/platform/config";
import { createLogger } from "@/platform/logging";

const _logger = createLogger(loadEnv());

_logger.info("Worker started. No queues are registered yet.");
