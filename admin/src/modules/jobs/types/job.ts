export type JobStatus = "WAITING" | "RUNNING" | "DONE" | "FAILED";

export type Job = Readonly<{
  id: string;
  videoName: string;
  step: string;
  status: JobStatus;
  percent: number;
  workerName: string | null;
  tookSeconds: number | null;
  tryCount: number;
  problem: string | null;
}>;

export type Worker = Readonly<{ name: string; busyPercent: number; task: string | null }>;

export type WorkerCardProps = Readonly<{ worker: Worker }>;

export type RetryButtonProps = Readonly<{ job: Job }>;
