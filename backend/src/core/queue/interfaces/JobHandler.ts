import type { Job } from "bullmq";

export type JobHandler<JobData> = (job: Job<JobData>) => Promise<void>;
