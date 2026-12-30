import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { notify } from "@/shared/lib/notify";
import { fetchJobBoard, retryJob } from "../api/jobsApi";

const _JOBS_KEY = ["jobs"] as const;
const _LOOK_AGAIN_MS = 4000;

export function useJobBoard() {
  return useQuery({ queryKey: _JOBS_KEY, queryFn: fetchJobBoard, refetchInterval: _LOOK_AGAIN_MS });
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
