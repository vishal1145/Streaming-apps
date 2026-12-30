import Image from "next/image";
import { NO_ARTWORK_URL } from "@/shared/constants/artwork";
import { classNames } from "@/shared/lib/classNames";
import type { StillProps } from "@/shared/types";

const _SIZES_ON_A_CARD = "(max-width: 640px) 50vw, 320px";

export function Still({
  imageUrl,
  description = "",
  sizes = _SIZES_ON_A_CARD,
  isDrifting,
  crop,
  frame = "aspect-video rounded-lg",
  className,
}: StillProps) {
  return (
    <span className={classNames("relative block overflow-hidden bg-black", frame, className)}>
      <span className={classNames("drift absolute inset-0", isDrifting && "drift-on")}>
        <Image
          src={imageUrl ?? NO_ARTWORK_URL}
          alt={description}
          fill
          sizes={sizes}
          className="object-cover"
          style={crop && { transform: `scale(${crop.zoom})`, transformOrigin: `${crop.left}% ${crop.top}%` }}
        />
      </span>
    </span>
  );
}
