import { isFinished, PauseUploadButton, progressText, StepLane, uploadName, useUploadActions } from "@/entities/upload";
import type { Upload } from "@/entities/upload";
import { CloseIcon } from "@/shared/components/icons/commonIcons";
import { Button } from "@/shared/components/ui/Button";
import { IconButton } from "@/shared/components/ui/IconButton";
import { StatusText } from "@/shared/components/ui/StatusText";
import { ThumbnailText } from "@/shared/components/ui/ThumbnailText";
import { formatBytes } from "@/shared/lib/formatters";
import { formatTimeAgo } from "@/shared/lib/formatTimeAgo";
import type { UploadRowProps } from "../types/props";

function _stateText(upload: Upload) {
  if (upload.problem !== null) return <StatusText text="Failed" tone="bad" />;
  if (upload.finishedAt !== null) return <span className="text-soft">Ready · {formatTimeAgo(upload.finishedAt)}</span>;
  return <span className="font-mono text-sm">{progressText(upload)}</span>;
}

export function UploadRow({ upload }: UploadRowProps) {
  const { retry, remove } = useUploadActions();

  return (
    <article
      aria-label={uploadName(upload)}
      className="grid items-center gap-x-4.5 gap-y-2 rounded-xl px-2.5 py-3 hover:bg-tile lg:grid-cols-[minmax(0,18rem)_minmax(0,1fr)_13rem]"
    >
      <ThumbnailText
        imageUrl={upload.backdropUrl}
        size="md"
        heading={uploadName(upload)}
        note={`${upload.fileName} · ${formatBytes(upload.sizeBytes)}`}
      />
      <StepLane upload={upload} />
      <div className="flex items-center gap-1">
        <span className="mr-auto">{_stateText(upload)}</span>
        {upload.problem === null ? <PauseUploadButton upload={upload} /> : null}
        {upload.problem === null ? null : (
          <Button type="button" tone="neutral" size="sm" onClick={() => retry.mutate(upload)}>
            Try again
          </Button>
        )}
        {isFinished(upload) ? null : (
          <IconButton label={`Remove ${upload.fileName}`} className="size-8" onClick={() => remove.mutate(upload)}>
            <CloseIcon className="size-4" />
          </IconButton>
        )}
      </div>
      {upload.problem === null ? null : <p className="text-sm text-bad lg:col-start-2">{upload.problem}</p>}
    </article>
  );
}
