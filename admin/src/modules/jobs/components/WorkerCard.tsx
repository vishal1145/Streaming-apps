import { Ruler } from "@/shared/components/ui/Ruler";
import { classNames } from "@/shared/lib/classNames";
import type { WorkerCardProps } from "../types/job";

export function WorkerCard({ worker }: WorkerCardProps) {
  return (
    <li className="grid grid-cols-[4rem_minmax(0,1fr)] items-center gap-4.5">
      <span
        aria-hidden="true"
        className={classNames("film-reel size-16 rounded-full", worker.task !== null && "film-reel-turning")}
      />
      <div>
        <b className="block text-lg">{worker.name}</b>
        <span className="block truncate text-sm text-soft">{worker.task ?? "Waiting for the next job"}</span>
        <Ruler label={`Processor use of ${worker.name}`} percent={worker.busyPercent} />
        <p className="mt-1.5 font-mono text-sm text-soft">CPU {worker.busyPercent}%</p>
      </div>
    </li>
  );
}
