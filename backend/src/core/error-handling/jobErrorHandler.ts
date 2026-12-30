import { UnrecoverableError } from "bullmq";
import type { JobHandler } from "@/core/queue";
import { describeError } from "./describeError";
import { reportError } from "./reportError";
import type { ErrorKind } from "./types/error";

const _KINDS_A_RETRY_CANNOT_FIX: ReadonlySet<ErrorKind> = new Set([
  "validation",
  "authentication",
  "authorization",
  "notFound",
  "conflict",
]);

export function isWorthRetrying(error: unknown): boolean {
  return !_KINDS_A_RETRY_CANNOT_FIX.has(describeError(error).kind);
}

export function guardJob<JobData>(jobName: string, handleJob: JobHandler<JobData>): JobHandler<JobData> {
  return async function runGuardedJob(job) {
    try {
      await handleJob(job);
    } catch (error) {
      reportError(error, `The ${jobName} job failed.`);
      if (!isWorthRetrying(error)) throw new UnrecoverableError(describeError(error).message);
      throw error;
    }
  };
}
