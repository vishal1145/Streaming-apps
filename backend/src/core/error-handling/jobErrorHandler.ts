import { UnrecoverableError } from "bullmq";
import type { JobHandler } from "@/core/queue";
import { describeError } from "./describeError";
import type { ErrorReporter } from "./interfaces/ErrorReporter";
import type { ErrorKind } from "./types/error";

const _KINDS_A_RETRY_CANNOT_FIX: ReadonlySet<ErrorKind> = new Set([
  "validation",
  "authentication",
  "authorization",
  "notFound",
  "conflict",
]);

export function guardJob<JobData>(
  jobName: string,
  handleJob: JobHandler<JobData>,
  errorReporter: ErrorReporter,
): JobHandler<JobData> {
  return async function runGuardedJob(job) {
    try {
      await handleJob(job);
    } catch (error) {
      errorReporter.report(error, `The ${jobName} job failed.`);
      const { kind, message } = describeError(error);
      if (_KINDS_A_RETRY_CANNOT_FIX.has(kind)) throw new UnrecoverableError(message);
      throw error;
    }
  };
}
