import { NO_ARTWORK_URL } from "@/shared/constants/artwork";
import { classNames } from "@/shared/lib/classNames";
import type { ThumbnailProps } from "@/shared/types";

const _CLASS_BY_SIZE = { sm: "w-16 rounded-md", md: "w-28 rounded-lg", full: "w-full rounded-xl" };

export function Thumbnail({ imageUrl, alt = "", size = "sm", className }: ThumbnailProps) {
  return (
    <img
      src={imageUrl ?? NO_ARTWORK_URL}
      alt={alt}
      className={classNames("block aspect-video shrink-0 bg-tile object-cover", _CLASS_BY_SIZE[size], className)}
    />
  );
}
