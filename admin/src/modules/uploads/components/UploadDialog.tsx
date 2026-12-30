import { useState } from "react";
import { useTitles } from "@/entities/title";
import { useUploadActions } from "@/entities/upload";
import type { VideoKind } from "@/entities/upload";
import { SelectField } from "@/shared/components/form/SelectField";
import { Dialog } from "@/shared/components/overlay/Dialog";
import { Button } from "@/shared/components/ui/Button";
import { ChipGroup } from "@/shared/components/ui/ChipGroup";
import type { UploadDialogProps } from "../types/props";

export function UploadDialog({ files, firstTitleId, onClose }: UploadDialogProps) {
  const { data: titles = [] } = useTitles();
  const { start } = useUploadActions();
  const [titleId, setTitleId] = useState(firstTitleId);
  const [isTrailer, setIsTrailer] = useState(false);

  const title = titles.find((candidate) => candidate.id === titleId) ?? titles[0];
  const isSeries = title?.kind === "SERIES";
  const mainKind: VideoKind = isSeries ? "EPISODE" : "FEATURE";
  const takesOnlyOne = files.length > 1 && (isTrailer || !isSeries);

  function startUploading() {
    if (title === undefined) return;
    start.mutate({ titleId: title.id, videoKind: isTrailer ? "TRAILER" : mainKind, files }, { onSuccess: onClose });
  }

  return (
    <Dialog
      isOpen
      title="What is this video?"
      onClose={onClose}
      footer={
        <>
          <Button type="button" tone="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button
            type="button"
            tone="solid"
            isBusy={start.isPending}
            disabled={title === undefined || takesOnlyOne}
            onClick={startUploading}
          >
            Start uploading
          </Button>
        </>
      }
    >
      <div className="flex flex-col gap-4">
        <p className="font-semibold text-strong">{files.map((file) => file.name).join(", ")}</p>
        {title === undefined ? (
          <p>Create a title first, then add its video.</p>
        ) : (
          <SelectField
            label="Title"
            value={title.id}
            onChange={(event) => setTitleId(event.target.value)}
            options={titles.map(({ id, name }) => ({ value: id, label: name }))}
          />
        )}
        <ChipGroup
          label="Which part"
          selected={isTrailer ? "trailer" : "main"}
          onSelect={(part) => setIsTrailer(part === "trailer")}
          options={[
            { value: "main", label: isSeries ? "Next episode" : "The whole film" },
            { value: "trailer", label: "Trailer" },
          ]}
        />
        {takesOnlyOne ? <p className="text-bad">Choose one file at a time for this.</p> : null}
      </div>
    </Dialog>
  );
}
