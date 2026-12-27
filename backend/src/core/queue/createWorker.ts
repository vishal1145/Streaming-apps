import { Worker } from "bullmq";
import type { Redis } from "ioredis";
import type { JobHandler } from "./interfaces/JobHandler";
import type { QueueName } from "./types/queue";

export function createWorker<JobData>(
  name: QueueName,
  handleJob: JobHandler<JobData>,
  connection: Redis,
  jobsAtOnce = 1,
): Worker<JobData> {
  return new Worker<JobData>(name, handleJob, { connection, concurrency: jobsAtOnce });
}
