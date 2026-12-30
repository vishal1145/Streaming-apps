import type { DataOf } from "@/core/http";

export type JobBoard = DataOf<"/admin/jobs">;

export type Job = JobBoard["jobs"][number];

export type JobStatus = Job["status"];

export type Worker = JobBoard["workers"][number];

export type WorkerCardProps = Readonly<{ worker: Worker }>;

export type RetryButtonProps = Readonly<{ job: Job }>;
