import { Queue } from "bullmq";
import { queueConnection } from "./queueConnection";
import type { QueueName } from "./types/queue";

const _ATTEMPTS_BEFORE_GIVING_UP = 3;
const _FIRST_RETRY_DELAY_MS = 5000;
const _KEEP_FINISHED_SECONDS = 86_400;
const _KEEP_FAILED_SECONDS = 604_800;

export function createQueue<JobData>(name: QueueName): Queue<JobData> {
  return new Queue<JobData>(name, {
    connection: queueConnection,
    defaultJobOptions: {
      attempts: _ATTEMPTS_BEFORE_GIVING_UP,
      backoff: { type: "exponential", delay: _FIRST_RETRY_DELAY_MS },
      removeOnComplete: { age: _KEEP_FINISHED_SECONDS },
      removeOnFail: { age: _KEEP_FAILED_SECONDS },
    },
  });
}
