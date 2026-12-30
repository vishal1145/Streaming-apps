import { api } from "@/core/http";
import type { Job, JobBoard } from "../types/job";

export function fetchJobBoard(): Promise<JobBoard> {
  return api.get("/admin/jobs");
}

export function retryJob({ id }: Job): Promise<void> {
  return api.post("/admin/jobs/{jobId}/retry", { path: { jobId: id } });
}
