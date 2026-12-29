import { Button } from "@/shared/components/ui/Button";
import { useSwitchBlocked } from "../queries/useViewers";
import type { BlockButtonProps } from "../types/props";

export function BlockButton({ viewer }: BlockButtonProps) {
  const { mutate, isPending } = useSwitchBlocked();

  return (
    <Button
      type="button"
      tone="neutral"
      size="sm"
      aria-label={`${viewer.isBlocked ? "Unblock" : "Block"} ${viewer.name}`}
      disabled={isPending}
      className={viewer.isBlocked ? undefined : "text-bad"}
      onClick={() => mutate(viewer)}
    >
      {viewer.isBlocked ? "Unblock" : "Block"}
    </Button>
  );
}
