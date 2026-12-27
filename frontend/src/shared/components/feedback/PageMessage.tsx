import { Button } from "@/shared/components/ui/Button";
import type { PageMessageProps } from "@/shared/types";

export function PageMessage({ text, tone = "plain", onRetry }: PageMessageProps) {
  return (
    <div className="flex flex-col items-center gap-4 rounded-2xl bg-panel px-6 py-12 text-center">
      <p role={tone === "error" ? "alert" : undefined} className={tone === "error" ? "text-bad" : "text-soft"}>
        {text}
      </p>
      {onRetry ? (
        <Button type="button" tone="quiet" size="sm" onClick={onRetry}>
          Try again
        </Button>
      ) : null}
    </div>
  );
}
