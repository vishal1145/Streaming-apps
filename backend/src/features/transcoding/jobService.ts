import * as conversionRepository from "./conversionRepository";
import { retryConversion } from "./conversionQueue";
import { readWorkerReports } from "./workerReports";

const _MS_PER_SECOND = 1000;

function _secondsBetween(start: Date | null, end: Date | null): number | null {
  if (start === null) return null;
  return Math.round(((end ?? new Date()).getTime() - start.getTime()) / _MS_PER_SECOND);
}

export async function listJobs() {
  const [found, reports] = await Promise.all([conversionRepository.findRecentJobs(), readWorkerReports()]);
  const jobs = found.map(({ video, failureReason, startedAt, finishedAt, ...job }) => ({
    ...job,
    videoName: video.name === video.title.name ? video.name : `${video.title.name} · ${video.name}`,
    tookSeconds: _secondsBetween(startedAt, finishedAt),
    problem: failureReason,
  }));
  const workers = reports.map((report) => {
    const current = jobs.find((job) => job.status === "RUNNING" && job.workerName === report.name);
    return { ...report, convertingName: current?.videoName ?? null };
  });
  return { jobs, workers };
}

export async function retryJob(jobId: string): Promise<void> {
  await retryConversion(jobId);
}
