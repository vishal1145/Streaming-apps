import { useState } from "react";
import type { ChangeEvent, DragEvent } from "react";
import { UploadIcon } from "@/shared/components/icons/commonIcons";
import { classNames } from "@/shared/lib/classNames";
import { VIDEO_TYPES } from "../lib/uploadOptions";
import type { DropZoneProps } from "../types/props";

function _zoneClass(isOver: boolean, isCompact: boolean): string {
  return classNames(
    "flex w-full cursor-pointer items-center gap-3.5 rounded-xl border-[1.5px] border-dashed border-line text-left transition-colors",
    isCompact ? "px-4 py-3" : "px-5 py-4.5",
    "focus-within:outline-2 focus-within:outline-accent focus-visible:outline-2 focus-visible:outline-accent hover:border-soft hover:bg-tile",
    isOver && "border-accent bg-tile",
  );
}

export function DropZone({ onFiles, onOpen, isCompact = false }: DropZoneProps) {
  const [isOver, setIsOver] = useState(false);

  function takeDropped(event: DragEvent<HTMLElement>) {
    event.preventDefault();
    setIsOver(false);
    if (event.dataTransfer.files.length > 0) onFiles([...event.dataTransfer.files]);
  }

  function takeChosen(event: ChangeEvent<HTMLInputElement>) {
    const picked = [...(event.target.files ?? [])];
    if (picked.length > 0) onFiles(picked);
    event.target.value = "";
  }

  function allowDrop(event: DragEvent<HTMLElement>) {
    event.preventDefault();
    setIsOver(true);
  }

  const labelContent = (
    <>
      <UploadIcon className={classNames("shrink-0", isCompact ? "size-5" : "size-6.5")} />
      <span>
        <b className={classNames("block", isCompact ? "text-sm" : "text-lg")}>
          {isCompact ? "Choose video file(s), or drop them here" : "Drop video files here, or choose them"}
        </b>
        <span className="text-soft">
          {isCompact
            ? "MP4, MOV, MKV or WebM, up to 60 GB each."
            : "MP4, MOV or MKV, up to 60 GB each. An upload carries on from where it stopped if the connection drops."}
        </span>
      </span>
    </>
  );

  if (onOpen) {
    return (
      <button
        type="button"
        onClick={onOpen}
        onDragOver={allowDrop}
        onDragLeave={() => setIsOver(false)}
        onDrop={takeDropped}
        className={_zoneClass(isOver, isCompact)}
      >
        {labelContent}
      </button>
    );
  }

  return (
    <label
      onDragOver={allowDrop}
      onDragLeave={() => setIsOver(false)}
      onDrop={takeDropped}
      className={_zoneClass(isOver, isCompact)}
    >
      {labelContent}
      <input type="file" multiple accept={VIDEO_TYPES} onChange={takeChosen} className="sr-only" />
    </label>
  );
}
