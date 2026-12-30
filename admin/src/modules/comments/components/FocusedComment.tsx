import { Link } from "react-router";
import { Avatar } from "@/shared/components/ui/Avatar";
import { Button } from "@/shared/components/ui/Button";
import { titlePath } from "@/shared/constants/appRoutes";
import { classNames } from "@/shared/lib/classNames";
import { countText } from "@/shared/lib/countText";
import { formatTimeAgo } from "@/shared/lib/formatTimeAgo";
import { reasonsText } from "../lib/commentQueues";
import type { FocusedCommentProps } from "../types/props";

const _KEY_CLASS = "rounded border border-current px-1 font-mono text-xs opacity-60";

export function FocusedComment({ comment, position, queueLength, onDecide, onNext }: FocusedCommentProps) {
  const isReported = comment.reports.length > 0;
  const isHateful = comment.reports.includes("Hate or harassment");

  return (
    <article className="max-w-4xl">
      <p className="text-soft">
        {position + 1} of {queueLength} · on{" "}
        <Link to={titlePath(comment.titleId)} className="font-bold text-strong underline underline-offset-3">
          {comment.titleName}
        </Link>{" "}
        · {formatTimeAgo(comment.createdAt)}
      </p>
      <blockquote className="mt-3.5 mb-6 text-2xl/tight font-bold tracking-tight text-balance sm:text-4xl/tight">
        {comment.body}
      </blockquote>
      <p className="flex items-center gap-2.5 font-bold">
        <Avatar name={comment.authorName} className="bg-raised text-strong" />
        {comment.authorName}
      </p>
      {isReported ? (
        <p className={classNames("mt-4 font-semibold", isHateful ? "text-bad" : "text-warn")}>
          Reported {countText(comment.reports.length, "time")}: {reasonsText(comment.reports)}
        </p>
      ) : null}
      <div className="mt-8 flex flex-wrap items-center gap-2.5">
        {comment.isHidden ? (
          <Button type="button" tone="solid" onClick={() => onDecide("restore")}>
            Restore <kbd className={_KEY_CLASS}>K</kbd>
          </Button>
        ) : null}
        {!comment.isHidden && isReported ? (
          <Button type="button" tone="solid" onClick={() => onDecide("keep")}>
            Keep <kbd className={_KEY_CLASS}>K</kbd>
          </Button>
        ) : null}
        {comment.isHidden ? null : (
          <Button type="button" tone="neutral" onClick={() => onDecide("hide")}>
            Hide <kbd className={_KEY_CLASS}>H</kbd>
          </Button>
        )}
        <Button type="button" tone="neutral" className="text-bad" onClick={() => onDecide("remove")}>
          Remove <kbd className={_KEY_CLASS}>R</kbd>
        </Button>
        {queueLength > 1 ? (
          <Button type="button" tone="ghost" className="ml-auto" onClick={onNext}>
            Next <kbd className={_KEY_CLASS}>J</kbd>
          </Button>
        ) : null}
      </div>
    </article>
  );
}
