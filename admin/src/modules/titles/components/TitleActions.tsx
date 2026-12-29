import { useNavigate } from "react-router";
import { Can } from "@/core/rbac";
import { useTitleActions } from "@/entities/title";
import { PauseIcon, PlayIcon, TrashIcon } from "@/shared/components/icons/commonIcons";
import { ConfirmDialog } from "@/shared/components/overlay/ConfirmDialog";
import { Button } from "@/shared/components/ui/Button";
import { APP_ROUTES } from "@/shared/constants/appRoutes";
import { useDisclosure } from "@/shared/hooks/useDisclosure";
import { countText } from "@/shared/lib/countText";
import { notify } from "@/shared/lib/notify";
import type { TitleProps } from "../types/props";

function _publishHint(isLive: boolean, hasVideo: boolean): string {
  if (isLive) return "Press to take it down";
  return hasVideo ? "Press to put it live" : "Add a video first";
}

export function TitleActions({ title }: TitleProps) {
  const navigate = useNavigate();
  const deletion = useDisclosure();
  const { update, remove } = useTitleActions();
  const isLive = title.status === "PUBLISHED";
  const hasVideo = title.videoCount > 0;

  function switchPublished() {
    update.mutate(
      { titleId: title.id, change: { status: isLive ? "DRAFT" : "PUBLISHED" } },
      { onSuccess: () => notify.success(isLive ? `${title.name} is back to draft` : `${title.name} is now live`) },
    );
  }

  function deleteForGood() {
    remove.mutate(title.id, {
      onSuccess() {
        notify.success(`${title.name} deleted`);
        void navigate(APP_ROUTES.titles);
      },
    });
  }

  return (
    <div className="my-7 flex flex-wrap items-center gap-3.5">
      <button
        type="button"
        aria-label={isLive ? "Take down" : "Publish"}
        disabled={(!hasVideo && !isLive) || update.isPending}
        onClick={switchPublished}
        className="grid size-15 cursor-pointer place-items-center rounded-full bg-accent text-ink-950 transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:bg-raised disabled:text-soft disabled:hover:scale-100"
      >
        {isLive ? <PauseIcon className="size-6" /> : <PlayIcon className="size-6" />}
      </button>
      <p className="mr-auto">
        <b className="block text-lg">{isLive ? "Live for viewers" : "Not live"}</b>
        <span className="text-sm text-soft">{_publishHint(isLive, hasVideo)}</span>
      </p>
      <Can capability="deleteTitles">
        <Button type="button" tone="neutral" className="text-bad" onClick={deletion.open}>
          <TrashIcon className="size-4.5" />
          Delete
        </Button>
      </Can>
      <ConfirmDialog
        isOpen={deletion.isOpen}
        title={`Delete ${title.name}?`}
        message={`This removes the title, its ${countText(title.videoCount, "video")}, artwork and subtitles for every viewer. It cannot be undone.`}
        confirmLabel="Delete title"
        isDangerous
        isBusy={remove.isPending}
        onConfirm={deleteForGood}
        onCancel={deletion.close}
      />
    </div>
  );
}
