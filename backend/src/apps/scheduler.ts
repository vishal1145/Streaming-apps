import { loadEnv } from "@/platform/config";
import { createLogger } from "@/platform/logging";

const _logger = createLogger(loadEnv());

_logger.info("Scheduler started. No recurring jobs are registered yet.");
