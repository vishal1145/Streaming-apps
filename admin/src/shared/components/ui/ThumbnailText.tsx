import type { ThumbnailTextProps } from "@/shared/types";
import { Thumbnail } from "./Thumbnail";

export function ThumbnailText({ imageUrl, heading, note, size }: ThumbnailTextProps) {
  return (
    <span className="flex min-w-0 items-center gap-3">
      <Thumbnail imageUrl={imageUrl} size={size} />
      <span className="min-w-0">
        <span className="block truncate font-bold text-strong">{heading}</span>
        <span className="block truncate text-sm text-soft">{note}</span>
      </span>
    </span>
  );
}
