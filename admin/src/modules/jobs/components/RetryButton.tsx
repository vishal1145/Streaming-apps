import { RetryIcon } from "@/shared/components/icons/commonIcons";
import { Button } from "@/shared/components/ui/Button";
import { useRetryJob } from "../queries/useJobs";
import type { RetryButtonProps } from "../types/job";

export function RetryButton({ job }: RetryButtonProps) {
  const { mutate, isPending } = useRetryJob();
  if (job.status !== "FAILED") return null;

  return (
    <Button type="button" tone="neutral" size="sm" disabled={isPending} onClick={() => mutate(job)}>
      <RetryIcon className="size-4" />
      Retry
    </Button>
  );
}
