import type { Logger } from "pino";
import type { ErrorReporter } from "./interfaces/ErrorReporter";

export function createErrorReporter(logger: Logger): ErrorReporter {
  return {
    report(error, whatFailed) {
      logger.error(error, whatFailed);
    },
  };
}
