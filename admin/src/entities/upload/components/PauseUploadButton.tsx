import type { ChangeEvent } from "react";
import { PauseIcon, PlayIcon } from "@/shared/components/icons/commonIcons";
import { IconButton } from "@/shared/components/ui/IconButton";
import { notify } from "@/shared/lib/notify";
import { hasFile, sendFile } from "../lib/fileSender";
import { useUploadActions } from "../mutations/useUploadActions";
import type { UploadProps } from "../types/props";

export function PauseUploadButton({ upload }: UploadProps) {
  const { pause } = useUploadActions();
  if (upload.stage !== "RECEIVING") return null;

  function carryOnWithFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (file === undefined) return;
    if (file.name === upload.fileName && file.size === upload.sizeBytes) sendFile({ uploadId: upload.id, file }, true);
    else notify.error(`Choose the same file again: ${upload.fileName}`);
  }

  if (upload.isPaused && !hasFile(upload.id)) {
    return (
      <label
        title={`Choose ${upload.fileName} again to carry on`}
        className="grid size-8 cursor-pointer place-items-center rounded-full bg-tile text-soft focus-within:outline-2 focus-within:outline-accent hover:bg-raised hover:text-strong"
      >
        <PlayIcon className="size-4" />
        <span className="sr-only">Choose {upload.fileName} again to carry on</span>
        <input type="file" onChange={carryOnWithFile} className="sr-only" />
      </label>
    );
  }

  return (
    <IconButton
      label={upload.isPaused ? "Resume upload" : "Pause upload"}
      className="size-8"
      onClick={() => pause.mutate(upload)}
    >
      {upload.isPaused ? <PlayIcon className="size-4" /> : <PauseIcon className="size-4" />}
    </IconButton>
  );
}
