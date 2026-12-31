import { Worker } from "bullmq";
import type { JobHandler } from "./interfaces/JobHandler";
import { queueConnection } from "./queueConnection";
import type { QueueName } from "./types/queue";

export function createWorker<JobData>(
  name: QueueName,
  handleJob: JobHandler<JobData>,
  jobsAtOnce = 1,
): Worker<JobData> {
  return new Worker<JobData>(name, handleJob, { connection: queueConnection, concurrency: jobsAtOnce, autorun: false });
}
