import { logger } from "@/core/logging";

export function reportError(error: unknown, whatFailed: string): void {
  logger.error(error, whatFailed);
}
