import { useState } from "react";
import { PageColumns } from "@/shared/components/layout/PageColumns";
import { PageHeader } from "@/shared/components/layout/PageHeader";
import { ChipGroup } from "@/shared/components/ui/ChipGroup";
import { useKeyPress } from "@/shared/hooks/useKeyPress";
import { commentsIn } from "../lib/commentQueues";
import { useDecideOnComment } from "../queries/useComments";
import type { CommentDecision, CommentQueue } from "../types/comment";
import type { CommentListProps } from "../types/props";
import { CommentList } from "./CommentList";
import { FocusedComment } from "./FocusedComment";

export function CommentDesk({ comments }: Pick<CommentListProps, "comments">) {
  const [queue, setQueue] = useState<CommentQueue>("reported");
  const [chosenId, setChosenId] = useState<string>();
  const { mutate: decideOnComment } = useDecideOnComment();
  const waiting = commentsIn(queue, comments);
  const position = Math.max(
    0,
    waiting.findIndex((comment) => comment.id === chosenId),
  );
  const focused = waiting[position];

  function decide(decision: CommentDecision) {
    if (focused) decideOnComment({ commentId: focused.id, decision });
  }

  function goToNext() {
    setChosenId(waiting[(position + 1) % waiting.length]?.id);
  }

  useKeyPress(function useShortcut(key) {
    if (focused === undefined) return;
    if (key === "j") goToNext();
    if (key === "r") decide("remove");
    if (key === "h" && !focused.isHidden) decide("hide");
    if (key === "k" && (focused.isHidden || focused.reports.length > 0)) decide(focused.isHidden ? "restore" : "keep");
  });

  return (
    <PageColumns
      sideLabel="The queue"
      side={<CommentList comments={waiting} focusedId={focused?.id} onFocus={setChosenId} />}
    >
      <PageHeader
        title="Comments"
        actions={
          <ChipGroup
            label="Which comments"
            selected={queue}
            onSelect={setQueue}
            options={[
              { value: "reported", label: "Reported", count: commentsIn("reported", comments).length },
              { value: "all", label: "All", count: commentsIn("all", comments).length },
              { value: "hidden", label: "Hidden", count: commentsIn("hidden", comments).length },
            ]}
          />
        }
      />
      {focused ? (
        <FocusedComment
          comment={focused}
          position={position}
          queueLength={waiting.length}
          onDecide={decide}
          onNext={goToNext}
        />
      ) : (
        <p className="mt-10 text-lg text-soft">
          {queue === "reported" ? "No reported comments. You are all caught up." : "Nothing here."}
        </p>
      )}
    </PageColumns>
  );
}
