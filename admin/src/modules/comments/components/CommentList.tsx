import { ThumbnailText } from "@/shared/components/ui/ThumbnailText";
import { classNames } from "@/shared/lib/classNames";
import type { CommentListProps } from "../types/props";

export function CommentList({ comments, focusedId, onFocus }: CommentListProps) {
  return (
    <>
      <div className="mb-3 flex items-baseline justify-between">
        <h2 className="text-xl font-extrabold tracking-tight">The queue</h2>
        <span className="text-soft">{comments.length}</span>
      </div>
      {comments.length === 0 ? <p className="text-soft">Empty.</p> : null}
      {comments.map((comment) => (
        <button
          key={comment.id}
          type="button"
          aria-current={comment.id === focusedId}
          onClick={() => onFocus(comment.id)}
          className={classNames(
            "grid w-full cursor-pointer grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-lg px-1.5 py-2 text-left hover:bg-tile focus-visible:outline-2 focus-visible:outline-accent",
            comment.id === focusedId && "bg-tile",
          )}
        >
          <ThumbnailText imageUrl={comment.backdropUrl} heading={comment.authorName} note={comment.body} />
          {comment.reports.length > 0 ? (
            <span className="font-mono text-sm text-warn">{comment.reports.length}</span>
          ) : null}
        </button>
      ))}
      <p className="mt-8 hidden text-sm text-soft md:block">Keys: K keep, H hide, R remove, J next.</p>
    </>
  );
}
