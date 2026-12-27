import { Button } from "@/shared/components/ui/Button";
import { classNames } from "@/shared/lib/classNames";
import type { PageMessageProps } from "@/shared/types";

export function PageMessage({ text, tone = "plain", onRetry }: PageMessageProps) {
  return (
    <div className="surface-card flex flex-col items-center gap-3 px-5 py-12 text-center">
      <p
        role={tone === "error" ? "alert" : undefined}
        className={classNames("text-sm", tone === "error" ? "text-rose-600 dark:text-rose-400" : "text-zinc-500")}
      >
        {text}
      </p>
      {onRetry ? (
        <Button type="button" tone="neutral" size="sm" onClick={onRetry}>
          Retry
        </Button>
      ) : null}
    </div>
  );
}
