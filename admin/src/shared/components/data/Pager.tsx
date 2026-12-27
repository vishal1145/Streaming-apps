import { Button } from "@/shared/components/ui/Button";
import type { PagerProps } from "@/shared/types";

export function Pager({ page, pageCount, onGoToPage }: PagerProps) {
  if (pageCount <= 1) return null;

  return (
    <nav aria-label="Pages" className="flex items-center justify-end gap-3 pt-4">
      <span className="font-mono text-xs text-soft">
        Page {page + 1} of {pageCount}
      </span>
      <Button type="button" tone="neutral" size="sm" disabled={page === 0} onClick={() => onGoToPage(page - 1)}>
        Previous
      </Button>
      <Button
        type="button"
        tone="neutral"
        size="sm"
        disabled={page >= pageCount - 1}
        onClick={() => onGoToPage(page + 1)}
      >
        Next
      </Button>
    </nav>
  );
}
