import { DataTable } from "@/shared/components/data/DataTable";
import { QueryStateView } from "@/shared/components/feedback/QueryStateView";
import { PageColumns } from "@/shared/components/layout/PageColumns";
import { PageHeader } from "@/shared/components/layout/PageHeader";
import { Section } from "@/shared/components/layout/Section";
import { StatusText } from "@/shared/components/ui/StatusText";
import { formatDuration } from "@/shared/lib/formatters";
import type { StatusTone, TableColumn } from "@/shared/types";
import { RetryButton } from "../components/RetryButton";
import { WorkerCard } from "../components/WorkerCard";
import { useJobs, useWorkers } from "../queries/useJobs";
import type { Job, JobStatus } from "../types/job";

const _LOOK_BY_STATUS: Record<JobStatus, { text: string; tone: StatusTone }> = {
  WAITING: { text: "Waiting", tone: "plain" },
  RUNNING: { text: "Running", tone: "busy" },
  DONE: { text: "Done", tone: "ok" },
  FAILED: { text: "Failed", tone: "bad" },
};

const _COLUMNS: TableColumn<Job>[] = [
  {
    key: "job",
    header: "Job",
    isHiddenOnPhone: true,
    renderCell: (job) => <span className="font-mono text-sm">{job.id}</span>,
  },
  {
    key: "video",
    header: "Video",
    renderCell: (job) => (
      <>
        <b className="block">{job.videoName}</b>
        {job.problem ? <span className="text-sm text-bad">{job.problem}</span> : null}
      </>
    ),
  },
  { key: "step", header: "Step", renderCell: (job) => <span className="font-mono text-sm">{job.step}</span> },
  {
    key: "status",
    header: "Status",
    renderCell: (job) => (
      <span className="flex items-baseline gap-2">
        <StatusText {..._LOOK_BY_STATUS[job.status]} />
        {job.status === "RUNNING" ? <span className="font-mono text-sm text-soft">{job.percent}%</span> : null}
      </span>
    ),
  },
  { key: "worker", header: "Worker", isHiddenOnPhone: true, renderCell: (job) => job.workerName ?? "Not picked up" },
  {
    key: "took",
    header: "Took",
    isHiddenOnPhone: true,
    renderCell: (job) => (job.tookSeconds === null ? "Not started" : formatDuration(job.tookSeconds)),
  },
  { key: "tries", header: "Tries", isHiddenOnPhone: true, isNumeric: true, renderCell: (job) => job.tryCount },
  { key: "action", header: "", isNumeric: true, renderCell: (job) => <RetryButton job={job} /> },
];

export function JobsPage() {
  const jobsQuery = useJobs();
  const workersQuery = useWorkers();

  return (
    <PageColumns>
      <PageHeader
        title="Jobs"
        description="Each quality of each video is one job. A job that fails is tried three times before it stops here."
      />
      <QueryStateView query={workersQuery}>
        {(workers) => (
          <ul className="grid gap-x-14 gap-y-6 lg:grid-cols-2">
            {workers.map((worker) => (
              <WorkerCard key={worker.name} worker={worker} />
            ))}
          </ul>
        )}
      </QueryStateView>
      <Section title="Recent jobs" note="Newest first">
        <QueryStateView query={jobsQuery}>
          {(jobs) => <DataTable caption="Recent jobs" columns={_COLUMNS} rows={jobs} readRowId={(job) => job.id} />}
        </QueryStateView>
      </Section>
    </PageColumns>
  );
}
