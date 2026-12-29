import { sampleReply } from "@/shared/lib/sampleReply";
import type { Job, JobStatus, Worker } from "../types/job";

const _WORKERS: Worker[] = [
  { name: "worker-1", busyPercent: 82, task: "Converting Salt Road · Episode 6 to 720p" },
  { name: "worker-2", busyPercent: 4, task: null },
];

function _job(
  id: string,
  [videoName, step, status]: readonly [string, string, JobStatus],
  [workerName, tookSeconds, tryCount]: readonly [string | null, number | null, number],
): Job {
  const isFailed = status === "FAILED";
  return {
    id,
    videoName,
    step,
    status,
    workerName,
    tookSeconds,
    tryCount,
    percent: status === "RUNNING" ? 38 : 0,
    problem: isFailed ? "The audio track could not be read." : null,
  };
}

let _jobs: Job[] = [
  _job("J-2291", ["Night Market", "480p", "WAITING"], [null, null, 0]),
  _job("J-2290", ["Salt Road · Episode 6", "720p", "RUNNING"], ["worker-1", 360, 1]),
  _job("J-2289", ["Night Bus", "Check", "FAILED"], ["worker-2", 4, 3]),
  _job("J-2288", ["Salt Road · Episode 6", "480p", "DONE"], ["worker-1", 540, 1]),
  _job("J-2287", ["Chai Break", "1080p", "DONE"], ["worker-2", 41, 1]),
  _job("J-2286", ["Chai Break", "720p", "DONE"], ["worker-2", 26, 1]),
  _job("J-2285", ["Monsoon Express · Trailer", "1080p", "DONE"], ["worker-1", 180, 1]),
  _job("J-2284", ["Monsoon Express · Trailer", "720p", "DONE"], ["worker-1", 120, 2]),
];

export function fetchJobs(): Promise<Job[]> {
  return sampleReply(_jobs);
}

export function fetchWorkers(): Promise<Worker[]> {
  return sampleReply(_WORKERS);
}

export function retryJob(job: Job): Promise<void> {
  _jobs = _jobs.map((known) => (known.id === job.id ? { ...known, status: "WAITING", problem: null } : known));
  return sampleReply(undefined);
}
