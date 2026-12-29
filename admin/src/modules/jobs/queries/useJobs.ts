import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { notify } from "@/shared/lib/notify";
import { fetchJobs, fetchWorkers, retryJob } from "../api/jobsApi";

const _JOBS_KEY = ["jobs"] as const;
const _WORKERS_KEY = ["workers"] as const;

export function useJobs() {
  return useQuery({ queryKey: _JOBS_KEY, queryFn: fetchJobs });
}

export function useWorkers() {
  return useQuery({ queryKey: _WORKERS_KEY, queryFn: fetchWorkers });
}

export function useRetryJob() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: retryJob,
    onSuccess(_reply, job) {
      notify.success(`${job.videoName} is back in the queue`);
      return queryClient.invalidateQueries({ queryKey: _JOBS_KEY });
    },
    onError: (error) => notify.fromError(error),
  });
}
