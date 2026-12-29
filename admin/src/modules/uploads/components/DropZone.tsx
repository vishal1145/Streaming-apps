import { useState } from "react";
import type { ChangeEvent, DragEvent } from "react";
import { UploadIcon } from "@/shared/components/icons/commonIcons";
import { classNames } from "@/shared/lib/classNames";
import type { DropZoneProps } from "../types/props";

const _VIDEO_TYPES = ".mp4,.mov,.mkv,video/*";

export function DropZone({ onFiles }: DropZoneProps) {
  const [isOver, setIsOver] = useState(false);

  function takeDropped(event: DragEvent<HTMLLabelElement>) {
    event.preventDefault();
    setIsOver(false);
    onFiles([...event.dataTransfer.files]);
  }

  function takeChosen(event: ChangeEvent<HTMLInputElement>) {
    onFiles([...(event.target.files ?? [])]);
    event.target.value = "";
  }

  function allowDrop(event: DragEvent<HTMLLabelElement>) {
    event.preventDefault();
    setIsOver(true);
  }

  return (
    <label
      onDragOver={allowDrop}
      onDragLeave={() => setIsOver(false)}
      onDrop={takeDropped}
      className={classNames(
        "flex cursor-pointer items-center gap-3.5 rounded-xl border-[1.5px] border-dashed border-line px-5 py-4.5 transition-colors",
        "focus-within:outline-2 focus-within:outline-accent hover:border-soft hover:bg-tile",
        isOver && "border-accent bg-tile",
      )}
    >
      <UploadIcon className="size-6.5 shrink-0" />
      <span>
        <b className="block text-lg">Drop video files here, or choose them</b>
        <span className="text-soft">
          MP4, MOV or MKV, up to 60 GB each. An upload carries on from where it stopped if the connection drops.
        </span>
      </span>
      <input type="file" multiple accept={_VIDEO_TYPES} onChange={takeChosen} className="sr-only" />
    </label>
  );
}
